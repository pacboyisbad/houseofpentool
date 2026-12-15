import SwiftUI

struct OverlayView: View {
    @Environment(CallSession.self) private var session
    @Environment(AppController.self) private var app
    @State private var typed = ""
    @FocusState private var askFocused: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            statusBar
            if let m = session.statusMessage { warning(m) }
            if session.clientNoSignal { warning("Client audio: no signal. Check the call app and System Audio Recording permission.") }
            answerCard
            sayNext
            if app.showAskField { askField }
            transcript
            Spacer(minLength: 0)
            sectionStrip
        }
        .padding(14)
        .padding(.top, 14)
        .frame(minWidth: 300)
        .onChange(of: app.showAskField) { _, v in askFocused = v }
    }

    private var statusBar: some View {
        TimelineView(.periodic(from: .now, by: 1)) { _ in
            HStack(spacing: 8) {
                Circle().fill(session.isRunning && !session.isPaused ? .red : .secondary).frame(width: 9, height: 9)
                Text(clock(session.elapsed)).monospacedDigit()
                if session.isPaused { Text("Paused").foregroundStyle(.orange) }
                Spacer()
                if let s = session.tracker.current {
                    Text(s.title).lineLimit(1)
                    if let left = session.tracker.timeLeftInSection {
                        Text(left >= 0 ? clock(left) : "+\(clock(-left))").monospacedDigit()
                            .foregroundStyle(left < 0 ? .red : .secondary)
                    }
                }
            }
            .font(.system(size: 12, weight: .medium))
        }
    }

    private var answerCard: some View {
        VStack(alignment: .leading, spacing: 6) {
            if !session.answerQuestion.isEmpty {
                Text("“\(session.answerQuestion)”").font(.system(size: 12)).foregroundStyle(.secondary).lineLimit(2)
            }
            if session.answer.isEmpty {
                Text(session.isAnswering ? "Thinking…" : "Answers appear here when the client asks a question.  ⌥↩ to answer now.")
                    .font(.system(size: 14)).foregroundStyle(.secondary)
            } else {
                Text(markdown(session.answer))
                    .font(.system(size: 17))
                    .foregroundStyle(session.answer.hasPrefix("Not in your deck") ? .orange : .primary)
                    .textSelection(.enabled)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(12)
        .background(.background.opacity(0.55), in: RoundedRectangle(cornerRadius: 10))
    }

    @ViewBuilder private var sayNext: some View {
        let t = session.tracker
        if t.nextSayLine != nil || t.nextAsk != nil || t.offScript {
            VStack(alignment: .leading, spacing: 4) {
                Text("SAY NEXT").font(.system(size: 10, weight: .semibold)).foregroundStyle(.secondary)
                if t.offScript { Text("Off script, holding your place").font(.system(size: 12)).foregroundStyle(.orange) }
                if let s = t.nextSayLine { Text("“\(s)”").font(.system(size: 14)) }
                if let a = t.nextAsk { Text("Ask: \(a)").font(.system(size: 14, weight: .medium)) }
            }
        }
    }

    private var askField: some View {
        TextField("Ask the copilot…", text: $typed)
            .textFieldStyle(.roundedBorder)
            .focused($askFocused)
            .onSubmit {
                if !typed.isEmpty { session.ask(typed) }
                typed = ""; app.showAskField = false
            }
            .onExitCommand { app.showAskField = false }
    }

    private var transcript: some View {
        VStack(alignment: .leading, spacing: 3) {
            ForEach(session.segments.suffix(6)) { s in line(s.speaker, s.text, volatile: false) }
            ForEach([Speaker.you, .client], id: \.self) { sp in
                if let v = session.volatile[sp], !v.isEmpty { line(sp, v, volatile: true) }
            }
        }
        .font(.system(size: 12))
    }

    private func line(_ sp: Speaker, _ text: String, volatile: Bool) -> some View {
        (Text(sp.label + ": ").bold().foregroundColor(sp == .you ? .blue : .green) + Text(text))
            .foregroundStyle(volatile ? .secondary : .primary)
            .lineLimit(3)
    }

    private var sectionStrip: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 6) {
                ForEach(session.tracker.sections) { s in
                    Button(s.title) { session.tracker.jump(to: s.id) }
                        .buttonStyle(.plain)
                        .font(.system(size: 11, weight: .medium))
                        .padding(.horizontal, 8).padding(.vertical, 4)
                        .background(s.id == session.tracker.currentIndex ? Color.accentColor : Color.secondary.opacity(0.2), in: Capsule())
                        .foregroundStyle(s.id == session.tracker.currentIndex ? .white : .primary)
                }
            }
        }
    }

    private func warning(_ m: String) -> some View {
        Text(m).font(.system(size: 12)).foregroundStyle(.orange).fixedSize(horizontal: false, vertical: true)
    }

    private func markdown(_ s: String) -> AttributedString {
        (try? AttributedString(markdown: s, options: .init(interpretedSyntax: .inlineOnlyPreservingWhitespace))) ?? AttributedString(s)
    }

    private func clock(_ t: TimeInterval) -> String {
        let s = Int(max(0, t)); return String(format: "%d:%02d", s / 60, s % 60)
    }
}

extension OverlayView {
    /// Sample content for milestone 1.
    static func loadDummy(into s: CallSession) {
        s.tracker = ScriptTracker(script: """
        ## Welcome (2 min)
        "Thanks for making the time, Monty."
        Ask: What's the launch date for the sauce?
        ## Packages (5 min)
        "We have three ways to launch Signature Sauce."
        ## Next steps
        """)
        s.answerQuestion = "How much is the Heritage Launch?"
        s.answer = "The Heritage Launch is **$3,500**, delivered in **4 weeks**.\nAsk: Would you like the jar label included?"
        s.segments = [Segment(speaker: .you, text: "So that's the three packages.", start: 0, end: 2),
                      Segment(speaker: .client, text: "How much is the Heritage Launch?", start: 3, end: 5)]
    }
}
