import SwiftUI
import SwiftData
import UniformTypeIdentifiers

struct SetupView: View {
    @Environment(AppController.self) private var app
    @Environment(CallSession.self) private var session
    @Environment(\.modelContext) private var ctx
    @Query(sort: \MeetingPack.createdAt, order: .reverse) private var packs: [MeetingPack]
    @State private var selection: MeetingPack?
    @State private var dropping = false

    var body: some View {
        NavigationSplitView {
            List(packs, selection: $selection) { p in
                VStack(alignment: .leading) {
                    Text(p.name).font(.headline)
                    Text(p.clientName).font(.caption).foregroundStyle(.secondary)
                }.tag(p)
                .contextMenu { Button("Delete", role: .destructive) { ctx.delete(p); if selection == p { selection = nil } } }
            }
            .toolbar {
                Button { let p = MeetingPack(); ctx.insert(p); selection = p } label: { Label("New pack", systemImage: "plus") }
            }
            .navigationSplitViewColumnWidth(min: 200, ideal: 220)
        } detail: {
            if let p = selection { editor(p) } else {
                ContentUnavailableView("No meeting pack", systemImage: "doc.on.doc", description: Text("Create a pack with +, drop in the deck, script and price list."))
            }
        }
        .onAppear { selection = selection ?? session.pack ?? packs.first }
    }

    @ViewBuilder private func editor(_ p: MeetingPack) -> some View {
        @Bindable var p = p
        @Bindable var session = session
        Form {
            Section {
                Label("Tell the client you use an AI note-taker: “I use an AI note-taker so I can focus on you. Is that okay?”", systemImage: "person.wave.2")
                Label("Share a single window or browser tab, never the whole screen.", systemImage: "rectangle.on.rectangle")
            }
            .foregroundStyle(.orange)

            Section("Meeting") {
                TextField("Meeting name", text: $p.name, prompt: Text("Signature Sauce"))
                TextField("Client", text: $p.clientName, prompt: Text("Cross Culture"))
            }

            Section("Deck (PDF, .md or .txt)") {
                ZStack {
                    RoundedRectangle(cornerRadius: 8).strokeBorder(style: StrokeStyle(lineWidth: 1.5, dash: [6]))
                        .foregroundStyle(dropping ? Color.accentColor : .secondary)
                    VStack(spacing: 4) {
                        Text(p.deckFileNames.isEmpty ? "Drop the deck here" : p.deckFileNames.joined(separator: ", "))
                        Text("\(p.deckText.count) characters loaded").font(.caption).foregroundStyle(.secondary)
                    }.padding()
                }
                .frame(height: 80)
                .onDrop(of: [.fileURL], isTargeted: $dropping) { providers in load(providers, into: p); return true }
                if !p.deckText.isEmpty { Button("Clear deck", role: .destructive) { p.deckText = ""; p.deckFileNames = [] } }
            }

            Section("Script — “## Section (3 min)” headings, \"lines to say\" in quotes, “Ask:” questions") {
                TextEditor(text: $p.script).font(.system(.body, design: .monospaced)).frame(minHeight: 140)
            }
            Section("Pricing and terms") { TextEditor(text: $p.pricing).frame(minHeight: 90) }
            Section("Notes (jar specs, timelines, anything else)") { TextEditor(text: $p.notes).frame(minHeight: 70) }

            Section("Audio") {
                Picker("Listen to call app", selection: $session.callApp) {
                    ForEach(CallApp.allCases) { Text($0.title).tag($0) }
                }
                meter("You (microphone)", session.levels[.you] ?? 0)
                meter("Client (\(session.callApp.title))", session.levels[.client] ?? 0)
                if let prog = session.assetProgress { ProgressView("Downloading speech model…", value: prog) }
                if let m = session.statusMessage { Text(m).foregroundStyle(.orange) }
                HStack {
                    Button(session.isRunning ? "Stop test" : "Test: say something and play a YouTube clip") {
                        Task { session.isRunning ? await session.stopCapture() : await session.start() }
                    }
                    Spacer()
                    Button("Screen-share self-test…") { selfTest() }
                }
                if session.isRunning {
                    ForEach(session.segments.suffix(4)) { s in Text("\(s.speaker.label): \(s.text)").font(.caption) }
                }
            }

            Section {
                Button {
                    try? ctx.save()
                    Task { if session.isRunning { await session.stopCapture() }; app.startCall(with: p) }
                } label: { Label("Start call", systemImage: "phone.fill").frame(maxWidth: .infinity) }
                .controlSize(.large).buttonStyle(.borderedProminent)
            }
        }
        .formStyle(.grouped)
    }

    private func meter(_ label: String, _ v: Float) -> some View {
        HStack { Text(label).frame(width: 200, alignment: .leading); ProgressView(value: Double(v)) }
    }

    private func load(_ providers: [NSItemProvider], into p: MeetingPack) {
        for provider in providers {
            _ = provider.loadObject(ofClass: URL.self) { url, _ in
                guard let url, let text = DeckReader.text(from: url) else { return }
                Task { @MainActor in
                    p.deckText += (p.deckText.isEmpty ? "" : "\n\n") + text
                    p.deckFileNames.append(url.lastPathComponent)
                    try? ctx.save()
                }
            }
        }
    }

    private func selfTest() {
        app.showPanel()
        let a = NSAlert()
        a.messageText = "Screen-share self-test"
        a.informativeText = """
        1. The panel is now showing.
        2. In your call app, start a meeting with yourself (or a second account) and share the way you will on the real call.
        3. Look at what the other side sees. The panel must NOT be visible.
        4. Then try sharing the full screen: the panel should auto-hide and the menu-bar icon turns into a warning. ⌥Space brings it back.
        Repeat for every new call app.
        """
        a.runModal()
    }
}
