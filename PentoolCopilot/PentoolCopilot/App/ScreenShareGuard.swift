import AppKit
import CoreGraphics

/// Best-effort detection that a call app is sharing the screen.
/// No public API reports this, so we look for the sharing toolbars/indicators that
/// Zoom, Meet (Chrome/Safari), Teams and the system draw while a share is live.
/// Window titles of other apps are only visible once Screen Recording permission is
/// granted; without it detection falls back to owner/layer heuristics and may miss shares.
@MainActor
final class ScreenShareGuard {
    private var timer: Timer?
    private var lastState = false
    private let onChange: (Bool) -> Void

    private static let titleHints = [
        "zoom share", "share toolbar", "sharing toolbar", "is sharing", "you are sharing",
        "you're presenting", "you are presenting", "stop sharing", "sharing control bar", "screen sharing",
    ]

    init(onChange: @escaping (Bool) -> Void) {
        self.onChange = onChange
        timer = Timer.scheduledTimer(withTimeInterval: 1.5, repeats: true) { [weak self] _ in
            MainActor.assumeIsolated { self?.poll() }
        }
    }

    private func poll() {
        let sharing = Self.isSharing()
        if sharing != lastState { lastState = sharing; onChange(sharing) }
    }

    static func isSharing() -> Bool {
        guard let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] else { return false }
        for w in list {
            let name = (w[kCGWindowName as String] as? String ?? "").lowercased()
            let owner = (w[kCGWindowOwnerName as String] as? String ?? "").lowercased()
            if titleHints.contains(where: name.contains) { return true }
            // Zoom's share toolbar is a small always-on-top window owned by zoom.us.
            if owner == "zoom.us", let layer = w[kCGWindowLayer as String] as? Int, layer > 0,
               let b = w[kCGWindowBounds as String] as? [String: CGFloat], (b["Height"] ?? 999) < 80 { return true }
        }
        return false
    }
}
