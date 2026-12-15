import AVFoundation
import Speech

/// One on-device SpeechAnalyzer + SpeechTranscriber per audio stream.
final class StreamTranscriber: @unchecked Sendable {
    let speaker: Speaker
    var onVolatile: (@Sendable (String) -> Void)?
    var onFinal: (@Sendable (String) -> Void)?
    var onLevel: (@Sendable (Float) -> Void)?

    private var analyzer: SpeechAnalyzer?
    private var transcriber: SpeechTranscriber?
    private var continuation: AsyncStream<AnalyzerInput>.Continuation?
    private var resultsTask: Task<Void, Never>?
    private var targetFormat: AVAudioFormat?
    private var converter: AVAudioConverter?
    private var converterInputFormat: AVAudioFormat?
    private let lock = NSLock()
    private var silentSince: Date?

    init(speaker: Speaker) { self.speaker = speaker }

    static func makeTranscriber(locale: Locale) -> SpeechTranscriber {
        SpeechTranscriber(locale: locale, transcriptionOptions: [], reportingOptions: [.volatileResults], attributeOptions: [])
    }

    /// Downloads on-device models if missing. Calls progress with 0...1.
    static func ensureAssets(locale: Locale, progress: @escaping @Sendable (Double) -> Void) async throws {
        let t = makeTranscriber(locale: locale)
        if let request = try await AssetInventory.assetInstallationRequest(supporting: [t]) {
            let obs = request.progress.observe(\.fractionCompleted) { p, _ in progress(p.fractionCompleted) }
            try await request.downloadAndInstall()
            obs.invalidate()
        }
        progress(1)
    }

    func start(locale: Locale) async throws {
        let t = Self.makeTranscriber(locale: locale)
        let a = SpeechAnalyzer(modules: [t])
        let (stream, cont) = AsyncStream<AnalyzerInput>.makeStream()
        lock.withLock {
            transcriber = t; analyzer = a; continuation = cont
        }
        targetFormat = await SpeechAnalyzer.bestAvailableAudioFormat(compatibleWith: [t])
        resultsTask = Task { [weak self] in
            do {
                for try await r in t.results {
                    guard let self else { return }
                    let text = String(r.text.characters).trimmingCharacters(in: .whitespacesAndNewlines)
                    if r.isFinal { if !text.isEmpty { self.onFinal?(text) }; self.onVolatile?("") }
                    else { self.onVolatile?(text) }
                }
            } catch { NSLog("Transcriber \(self?.speaker.rawValue ?? ""): \(error)") }
        }
        try await a.start(inputSequence: stream)
    }

    /// Called on the audio thread.
    func append(_ buffer: AVAudioPCMBuffer) {
        onLevel?(AudioLevel.rms(buffer))
        lock.lock(); defer { lock.unlock() }
        guard let continuation, let target = targetFormat else { return }
        if converterInputFormat != buffer.format {
            converter = AVAudioConverter(from: buffer.format, to: target)
            converterInputFormat = buffer.format
        }
        guard let converter else { return }
        let ratio = target.sampleRate / buffer.format.sampleRate
        let cap = AVAudioFrameCount(Double(buffer.frameLength) * ratio) + 1024
        guard let out = AVAudioPCMBuffer(pcmFormat: target, frameCapacity: cap) else { return }
        var fed = false
        var err: NSError?
        converter.convert(to: out, error: &err) { _, status in
            if fed { status.pointee = .noDataNow; return nil }
            fed = true; status.pointee = .haveData; return buffer
        }
        if err == nil, out.frameLength > 0 { continuation.yield(AnalyzerInput(buffer: out)) }
    }

    func stop() async {
        let (a, c) = lock.withLock { () -> (SpeechAnalyzer?, AsyncStream<AnalyzerInput>.Continuation?) in
            defer { analyzer = nil; continuation = nil; converter = nil; converterInputFormat = nil }
            return (analyzer, continuation)
        }
        c?.finish()
        try? await a?.finalizeAndFinishThroughEndOfInput()
        resultsTask?.cancel()
    }
}
