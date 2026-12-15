import AVFoundation

/// Stream "You": the default microphone.
final class MicCapture: @unchecked Sendable {
    private let engine = AVAudioEngine()
    var onBuffer: ((AVAudioPCMBuffer) -> Void)?

    static func requestPermission() async -> Bool {
        await AVCaptureDevice.requestAccess(for: .audio)
    }

    func start() throws {
        let input = engine.inputNode
        let format = input.outputFormat(forBus: 0)
        guard format.sampleRate > 0 else { throw CaptureError.noInputDevice }
        input.removeTap(onBus: 0)
        input.installTap(onBus: 0, bufferSize: 4096, format: format) { [weak self] buf, _ in
            self?.onBuffer?(buf)
        }
        engine.prepare()
        try engine.start()
    }

    func stop() {
        engine.inputNode.removeTap(onBus: 0)
        engine.stop()
    }
}

enum CaptureError: LocalizedError {
    case noInputDevice, osStatus(String, OSStatus), processNotFound(String)
    var errorDescription: String? {
        switch self {
        case .noInputDevice: "No microphone found."
        case .osStatus(let what, let s): "\(what) failed (OSStatus \(s))."
        case .processNotFound(let n): "\(n) isn't running or isn't playing audio yet. Start the call, then press Start again."
        }
    }
}
