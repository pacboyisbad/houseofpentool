import AppKit
import SwiftUI
import SwiftData
import KeyboardShortcuts
import Observation

extension KeyboardShortcuts.Name {
    static let togglePanel = Self("togglePanel", default: .init(.space, modifiers: [.option]))
    static let answerNow = Self("answerNow", default: .init(.return, modifiers: [.option]))
    static let nextSection = Self("nextSection", default: .init(.rightArrow, modifiers: [.option]))
    static let prevSection = Self("prevSection", default: .init(.leftArrow, modifiers: [.option]))
    static let typeQuestion = Self("typeQuestion", default: .init(.slash, modifiers: [.option]))
    static let pauseListening = Self("pauseListening", default: .init(.p, modifiers: [.option]))
    static let endCall = Self("endCall", default: .init(.e, modifiers: [.option]))
}

@MainActor @Observable
final class AppController {
    let session = CallSession()
    let container: ModelContainer
    var showAskField = false
    var shareWarning = false
    var panelDisplayID: CGDirectDisplayID? = UserDefaults.standard.object(forKey: "panelDisplay") as? CGDirectDisplayID {
        didSet { UserDefaults.standard.set(panelDisplayID, forKey: "panelDisplay") }
    }
    var autoHideOnShare = UserDefaults.standard.object(forKey: "autoHideOnShare") as? Bool ?? true {
        didSet { UserDefaults.standard.set(autoHideOnShare, forKey: "autoHideOnShare") }
    }

    private var panel: OverlayPanel?
    private var shareGuard: ScreenShareGuard?
    var openWindow: ((String) -> Void)?

    init() {
        container = try! ModelContainer(for: MeetingPack.self, Meeting.self)
        session.attach(container.mainContext)
        registerHotkeys()
        shareGuard = ScreenShareGuard { [weak self] sharing in self?.shareChanged(sharing) }
    }

    // MARK: Panel

    var panelVisible: Bool { panel?.isVisible ?? false }

    func showPanel() {
        if panel == nil {
            panel = OverlayPanel { OverlayView().environment(self.session).environment(self) }
        }
        if let id = panelDisplayID, let screen = NSScreen.screens.first(where: { $0.displayID == id }), panel?.screen != screen {
            panel?.move(to: screen)
        }
        panel?.orderFrontRegardless()
        shareWarning = false
    }

    func hidePanel() { panel?.orderOut(nil) }
    func togglePanel() { panelVisible ? hidePanel() : showPanel() }

    private func shareChanged(_ sharing: Bool) {
        guard autoHideOnShare, sharing, panelVisible else { return }
        hidePanel()
        shareWarning = true   // shown in menu-bar icon; ⌥Space brings it back
    }

    // MARK: Call flow

    func startCall(with pack: MeetingPack?) {
        if let pack { session.load(pack: pack) }
        showPanel()
        Task { await session.start() }
    }

    func endCall() {
        guard session.isRunning else { return }
        Task {
            hidePanel()
            openWindow?("summary")
            NSApp.activate()
            await session.endCall()
        }
    }

    // MARK: Hotkeys

    private func registerHotkeys() {
        KeyboardShortcuts.onKeyUp(for: .togglePanel) { [weak self] in self?.togglePanel() }
        KeyboardShortcuts.onKeyUp(for: .answerNow) { [weak self] in self?.session.answerLastClientLine() }
        KeyboardShortcuts.onKeyUp(for: .nextSection) { [weak self] in
            guard let s = self?.session else { return }; s.tracker.jump(to: s.tracker.currentIndex + 1)
        }
        KeyboardShortcuts.onKeyUp(for: .prevSection) { [weak self] in
            guard let s = self?.session else { return }; s.tracker.jump(to: s.tracker.currentIndex - 1)
        }
        KeyboardShortcuts.onKeyUp(for: .typeQuestion) { [weak self] in
            guard let self else { return }
            showPanel(); panel?.makeKey(); showAskField = true
        }
        KeyboardShortcuts.onKeyUp(for: .pauseListening) { [weak self] in self?.session.togglePause() }
        KeyboardShortcuts.onKeyUp(for: .endCall) { [weak self] in self?.endCall() }
    }
}

extension NSScreen {
    var displayID: CGDirectDisplayID? { deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? CGDirectDisplayID }
}
