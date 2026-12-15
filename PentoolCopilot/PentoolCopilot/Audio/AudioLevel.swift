import AVFoundation
import Accelerate

enum AudioLevel {
    /// RMS of the first channel, 0...1 (roughly), for level meters.
    static func rms(_ buffer: AVAudioPCMBuffer) -> Float {
        guard let ch = buffer.floatChannelData?[0], buffer.frameLength > 0 else { return 0 }
        var v: Float = 0
        vDSP_rmsqv(ch, 1, &v, vDSP_Length(buffer.frameLength))
        return v
    }
}
