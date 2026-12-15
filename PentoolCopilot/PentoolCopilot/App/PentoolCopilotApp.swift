import SwiftUI
import SwiftData

@main
struct PentoolCopilotApp: App {
    @State private var app = AppController()

    var body: some Scene {
        MenuBarExtra {
            MenuContent().environment(app).environment(app.session)
        } label: {
            MenuBarLabel().environment(app)
        }
        .menuBarExtraStyle(.menu)

        Window("Meeting setup", id: "setup") {
            SetupView().environment(app).environment(app.session).modelContainer(app.container)
        }
        .defaultSize(width: 760, height: 680)

        Window("After the call", id: "summary") {
            SummaryView().environment(app).environment(app.session).modelContainer(app.container)
        }
        .defaultSize(width: 820, height: 720)

        Settings {
            SettingsView().environment(app).environment(app.session)
        }
    }
}

struct MenuContent: View {
    @Environment(AppController.self) private var app
    @Environment(CallSession.self) private var session
    @Environment(\.openWindow) private var openWindow
    @Environment(\.openSettings) private var openSettings

    var body: some View {
        Group {
            if app.shareWarning { Text("Panel hidden: screen share detected (⌥Space to show)") }
            Button("Meeting setup…") { open("setup") }
            if session.isRunning {
                Button(session.isPaused ? "Resume listening" : "Pause listening") { session.togglePause() }
                Button("End call and write summary") { app.endCall() }
            } else if let p = session.pack {
                Button("Start call – \(p.name)") { app.startCall(with: p) }
            }
            Button(app.panelVisible ? "Hide panel" : "Show panel") { app.togglePanel() }
            Button("Show panel with sample data") { OverlayView.loadDummy(into: session); app.showPanel() }
            Divider()
            Button("Past calls…") { open("summary") }
            Button("Settings…") { NSApp.activate(); openSettings() }
            Divider()
            Button("Quit Pentool Copilot") { NSApp.terminate(nil) }.keyboardShortcut("q")
        }
    }

    private func open(_ id: String) { NSApp.activate(); openWindow(id: id) }
}

/// The menu-bar icon. It appears at launch, so it hooks up window opening for hotkeys.
struct MenuBarLabel: View {
    @Environment(AppController.self) private var app
    @Environment(\.openWindow) private var openWindow
    var body: some View {
        Image(systemName: app.shareWarning ? "exclamationmark.triangle.fill"
              : app.session.isRunning ? "waveform.circle.fill" : "waveform.circle")
            .onAppear { app.openWindow = { id in openWindow(id: id) } }
    }
}
