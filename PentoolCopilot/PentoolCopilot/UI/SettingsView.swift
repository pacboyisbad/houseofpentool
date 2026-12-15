import SwiftUI
import KeyboardShortcuts

struct SettingsView: View {
    @Environment(AppController.self) private var app
    @Environment(CallSession.self) private var session
    @State private var apiKey = Keychain.load() ?? ""
    @State private var saved = false

    var body: some View {
        @Bindable var app = app
        @Bindable var session = session
        TabView {
            Form {
                Section("Anthropic API key") {
                    SecureField("sk-ant-…", text: $apiKey)
                    HStack {
                        Button("Save to Keychain") { Keychain.save(apiKey.trimmingCharacters(in: .whitespacesAndNewlines)); saved = true }
                        if saved { Text("Saved").foregroundStyle(.secondary) }
                    }
                    Text("Stored in your Keychain, never in a file. Only text (the meeting pack and the last 90 seconds of transcript) is sent.")
                        .font(.caption).foregroundStyle(.secondary)
                }
                Section("Speech") {
                    Picker("Language", selection: $session.localeID) {
                        ForEach(["en-US", "en-GB", "en-IN", "en-AU"], id: \.self) { Text($0) }
                    }
                }
                Section("Panel") {
                    Picker("Open panel on", selection: $app.panelDisplayID) {
                        Text("Current display").tag(CGDirectDisplayID?.none)
                        ForEach(NSScreen.screens, id: \.displayID) { s in Text(s.localizedName).tag(s.displayID) }
                    }
                    Toggle("Auto-hide the panel when a screen share is detected", isOn: $app.autoHideOnShare)
                }
            }
            .formStyle(.grouped)
            .tabItem { Label("General", systemImage: "gear") }

            Form {
                KeyboardShortcuts.Recorder("Show or hide panel", name: .togglePanel)
                KeyboardShortcuts.Recorder("Answer now", name: .answerNow)
                KeyboardShortcuts.Recorder("Next section", name: .nextSection)
                KeyboardShortcuts.Recorder("Previous section", name: .prevSection)
                KeyboardShortcuts.Recorder("Type a question", name: .typeQuestion)
                KeyboardShortcuts.Recorder("Pause or resume listening", name: .pauseListening)
                KeyboardShortcuts.Recorder("End call", name: .endCall)
            }
            .formStyle(.grouped)
            .tabItem { Label("Hotkeys", systemImage: "keyboard") }
        }
        .frame(width: 520, height: 420)
    }
}
