import Foundation
import SwiftUI
import SwiftData
import Observation

/// Everything live during a call. Main-actor only; audio callbacks hop here.
@MainActor @Observable
final class CallSession {
    // Settings
    var callApp: CallApp = CallApp(rawValue: UserDefaults.standard.string(forKey: "callApp") ?? "") ?? .zoom {
        didSet { UserDefaults.standard.set(callApp.rawValue, forKey: "callApp") }
    }
    var localeID: String = UserDefaults.standard.string(forKey: "locale") ?? "en-US" {
        didSet { UserDefaults.standard.set(localeID, forKey: "locale") }
    }

    // State
    var pack: MeetingPack?
    var isRunning = false
    var isPaused = false
    var startedAt: Date?
    var segments: [Segment] = []
    var volatile: [Speaker: String] = [:]
    var levels: [Speaker: Float] = [.you: 0, .client: 0]
    var tracker = ScriptTracker()
    var answer = ""
    var answerQuestion = ""
    var isAnswering = false
    var statusMessage: String?
    var clientNoSignal = false
    var assetProgress: Double?
    var finishedMeeting: Meeting?
    var isWrappingUp = false

    private let mic = MicCapture()
    private let tap = ProcessTapCapture()
    private let youSTT = StreamTranscriber(speaker: .you)
    private let clientSTT = StreamTranscriber(speaker: .client)
    private var answerTask: Task<Void, Never>?
    private var pendingQuestion: Task<Void, Never>?
    private var lastClientAudio = Date()
    private var lastClientLoud = Date()
    private var modelContext: ModelContext?

    func attach(_ ctx: ModelContext) { modelContext = ctx }

    var elapsed: TimeInterval { startedAt.map { Date().timeIntervalSince($0) } ?? 0 }

    // MARK: Start / stop

    func load(pack: MeetingPack) {
        self.pack = pack
        tracker = ScriptTracker(script: pack.script)
    }

    /// Captures both streams. `testOnly` = setup-window test without a pack.
    func start() async {
        guard !isRunning else { return }
        statusMessage = nil
        guard await MicCapture.requestPermission() else {
            statusMessage = "Microphone access is off. Turn it on in System Settings › Privacy & Security › Microphone."
            return
        }
        let locale = Locale(identifier: localeID)
        do {
            try await StreamTranscriber.ensureAssets(locale: locale) { p in
                Task { @MainActor in self.assetProgress = p < 1 ? p : nil }
            }
        } catch {
            statusMessage = "Couldn't download speech models: \(error.localizedDescription)"; return
        }

        wire(youSTT, .you); wire(clientSTT, .client)
        mic.onBuffer = { [youSTT] b in youSTT.append(b) }
        tap.onBuffer = { [clientSTT] b in clientSTT.append(b) }
        do {
            try await youSTT.start(locale: locale)
            try await clientSTT.start(locale: locale)
            try mic.start()
        } catch {
            statusMessage = error.localizedDescription; return
        }
        do { try tap.start(app: callApp) }
        catch { statusMessage = "Client audio: \(error.localizedDescription)" }

        segments = []; answer = ""; answerQuestion = ""
        startedAt = Date(); tracker.sectionStartedAt = Date()
        lastClientLoud = Date(); lastClientAudio = Date()
        isRunning = true; isPaused = false
        startSignalWatch()
    }

    private func wire(_ stt: StreamTranscriber, _ speaker: Speaker) {
        stt.onVolatile = { [weak self] text in Task { @MainActor in self?.volatileText(text, speaker) } }
        stt.onFinal = { [weak self] text in Task { @MainActor in self?.finalText(text, speaker) } }
        stt.onLevel = { [weak self] lvl in Task { @MainActor in self?.level(lvl, speaker) } }
    }

    func stopCapture() async {
        mic.stop(); tap.stop()
        await youSTT.stop(); await clientSTT.stop()
        isRunning = false; volatile = [:]; levels = [.you: 0, .client: 0]
        pendingQuestion?.cancel(); answerTask?.cancel()
    }

    func togglePause() {
        guard isRunning else { return }
        isPaused.toggle()
        if isPaused { mic.stop(); tap.stop() }
        else {
            try? mic.start()
            do { try tap.start(app: callApp) } catch { statusMessage = "Client audio: \(error.localizedDescription)" }
        }
    }

    // MARK: Transcript

    private func level(_ v: Float, _ s: Speaker) {
        levels[s] = min(1, v * 6)
        if s == .client {
            lastClientAudio = Date()
            if v > 0.003 { lastClientLoud = Date() }
        }
    }

    private func volatileText(_ t: String, _ s: Speaker) {
        volatile[s] = t
        // Client still talking: hold any pending question.
        if s == .client, !t.isEmpty { pendingQuestion?.cancel() }
    }

    private func finalText(_ t: String, _ s: Speaker) {
        let now = elapsed
        segments.append(Segment(speaker: s, text: t, start: max(0, now - 3), end: now))
        switch s {
        case .you: tracker.ingest(you: t)
        case .client:
            guard QuestionDetector.isQuestion(t) else { return }
            pendingQuestion?.cancel()
            pendingQuestion = Task { [weak self] in
                try? await Task.sleep(for: .milliseconds(700))
                guard !Task.isCancelled, let self else { return }
                if (self.volatile[.client] ?? "").isEmpty { self.ask(t) }
            }
        }
    }

    /// Detect a silent tap (permission denied returns zeros).
    private func startSignalWatch() {
        Task { [weak self] in
            while let self, self.isRunning {
                try? await Task.sleep(for: .seconds(2))
                self.clientNoSignal = !self.isPaused && Date().timeIntervalSince(self.lastClientLoud) > 60
            }
        }
    }

    // MARK: Live answers

    func answerLastClientLine() {
        let q = segments.last(where: { $0.speaker == .client })?.text ?? volatile[.client] ?? ""
        guard !q.isEmpty else { statusMessage = "The client hasn't said anything yet."; return }
        ask(q)
    }

    func ask(_ question: String) {
        answerTask?.cancel()
        guard let key = Keychain.load(), !key.isEmpty else { statusMessage = ClaudeClient.ClientError.noKey.localizedDescription; return }
        let cutoff = elapsed - 90
        let recent = Prompts.format(segments.filter { $0.end >= cutoff })
        let user = Prompts.liveUser(section: tracker.current?.title ?? "—", transcript: recent.isEmpty ? "(nothing yet)" : recent, question: question)
        let packText = pack?.promptText ?? "(no meeting pack loaded)"
        answerQuestion = question; answer = ""; isAnswering = true
        answerTask = Task { [weak self] in
            let client = ClaudeClient(apiKey: key)
            do {
                for try await delta in client.stream(model: Prompts.liveModel, maxTokens: 220, system: Prompts.liveSystem, pack: packText, user: user) {
                    guard let self, !Task.isCancelled else { return }
                    self.answer += delta
                }
            } catch is CancellationError {
            } catch {
                if !Task.isCancelled { self?.answer = "⚠︎ \(error.localizedDescription)" }
            }
            if !Task.isCancelled { self?.isAnswering = false }
        }
    }

    // MARK: End of call

    func endCall() async {
        guard isRunning else { return }
        await stopCapture()
        let title = pack.map { "\($0.clientName.isEmpty ? "" : $0.clientName + " – ")\($0.name)" } ?? "Call"
        let meeting = Meeting(title: title, date: startedAt ?? Date(), packSnapshot: pack?.promptText ?? "")
        meeting.duration = elapsed
        meeting.transcript = segments
        modelContext?.insert(meeting)
        try? modelContext?.save()
        finishedMeeting = meeting
        await wrapUp(meeting)
    }

    func wrapUp(_ meeting: Meeting) async {
        guard let key = Keychain.load(), !key.isEmpty else { statusMessage = ClaudeClient.ClientError.noKey.localizedDescription; return }
        isWrappingUp = true; defer { isWrappingUp = false }
        let checklist = ScriptTracker(script: pack?.script ?? "").sections.flatMap(\.asks)
        let user = Prompts.wrapUpUser(pack: meeting.packSnapshot, transcript: Prompts.format(meeting.transcript), checklist: checklist)
        do {
            let raw = try await ClaudeClient(apiKey: key).complete(model: Prompts.wrapUpModel, maxTokens: 3000, system: Prompts.wrapUpSystem, pack: meeting.packSnapshot, user: user)
            guard let s = raw.firstIndex(of: "{"), let e = raw.lastIndex(of: "}") else { throw CocoaError(.coderReadCorrupt) }
            meeting.wrapUp = try JSONDecoder().decode(WrapUp.self, from: Data(raw[s...e].utf8))
            try? modelContext?.save()
        } catch {
            statusMessage = "Summary failed: \(error.localizedDescription)"
        }
    }
}
