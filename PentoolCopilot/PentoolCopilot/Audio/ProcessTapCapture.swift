import AVFoundation
import CoreAudio
import AudioToolbox

/// Which app the client's voice comes from.
enum CallApp: String, CaseIterable, Identifiable, Codable, Sendable {
    case zoom, chrome, safari, teams, system
    var id: String { rawValue }
    var title: String {
        switch self {
        case .zoom: "Zoom"; case .chrome: "Google Chrome"; case .safari: "Safari"
        case .teams: "Microsoft Teams"; case .system: "All system audio"
        }
    }
    /// Bundle-id prefixes; browsers play audio from helper processes.
    var bundlePrefixes: [String] {
        switch self {
        case .zoom: ["us.zoom"]
        case .chrome: ["com.google.Chrome"]
        case .safari: ["com.apple.Safari", "com.apple.WebKit"]
        case .teams: ["com.microsoft.teams", "com.microsoft.teams2"]
        case .system: []
        }
    }
}

/// Stream "Client": Core Audio process tap (macOS 14.2+) on the call app, via a private aggregate device.
/// Works with headphones; needs no virtual audio driver.
final class ProcessTapCapture: @unchecked Sendable {
    var onBuffer: ((AVAudioPCMBuffer) -> Void)?
    private var tapID = AudioObjectID(kAudioObjectUnknown)
    private var aggregateID = AudioObjectID(kAudioObjectUnknown)
    private var procID: AudioDeviceIOProcID?
    private var format: AVAudioFormat?
    private let queue = DispatchQueue(label: "copilot.processtap", qos: .userInteractive)

    // MARK: Process lookup

    static func processObjects(for app: CallApp) throws -> [AudioObjectID] {
        let all: [AudioObjectID] = try readArray(AudioObjectID(kAudioObjectSystemObject), kAudioHardwarePropertyProcessObjectList)
        return all.filter { obj in
            guard let bid = try? readString(obj, kAudioProcessPropertyBundleID) else { return false }
            return app.bundlePrefixes.contains { bid.lowercased().hasPrefix($0.lowercased()) }
        }
    }

    func start(app: CallApp) throws {
        stop()
        let desc: CATapDescription
        if app == .system {
            desc = CATapDescription(stereoGlobalTapButExcludeProcesses: [])
        } else {
            let objs = try Self.processObjects(for: app)
            guard !objs.isEmpty else { throw CaptureError.processNotFound(app.title) }
            desc = CATapDescription(stereoMixdownOfProcesses: objs)
        }
        desc.uuid = UUID()
        desc.muteBehavior = .unmuted
        desc.isPrivate = true
        desc.name = "Pentool Copilot tap"

        var tap = AudioObjectID(kAudioObjectUnknown)
        var err = AudioHardwareCreateProcessTap(desc, &tap)
        guard err == noErr else { throw CaptureError.osStatus("Creating the process tap", err) }
        tapID = tap

        // Tap stream format.
        var asbd = AudioStreamBasicDescription()
        var size = UInt32(MemoryLayout<AudioStreamBasicDescription>.size)
        var addr = AudioObjectPropertyAddress(mSelector: kAudioTapPropertyFormat, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
        err = AudioObjectGetPropertyData(tapID, &addr, 0, nil, &size, &asbd)
        guard err == noErr, let fmt = AVAudioFormat(streamDescription: &asbd) else { throw CaptureError.osStatus("Reading tap format", err) }
        format = fmt

        // Aggregate device built around the default output, with the tap attached.
        let outputUID = try Self.defaultOutputUID()
        let aggDesc: [String: Any] = [
            kAudioAggregateDeviceNameKey: "Pentool Copilot Aggregate",
            kAudioAggregateDeviceUIDKey: UUID().uuidString,
            kAudioAggregateDeviceMainSubDeviceKey: outputUID,
            kAudioAggregateDeviceIsPrivateKey: true,
            kAudioAggregateDeviceIsStackedKey: false,
            kAudioAggregateDeviceTapAutoStartKey: true,
            kAudioAggregateDeviceSubDeviceListKey: [[kAudioSubDeviceUIDKey: outputUID]],
            kAudioAggregateDeviceTapListKey: [[kAudioSubTapDriftCompensationKey: true, kAudioSubTapUIDKey: desc.uuid.uuidString]],
        ]
        var agg = AudioObjectID(kAudioObjectUnknown)
        err = AudioHardwareCreateAggregateDevice(aggDesc as CFDictionary, &agg)
        guard err == noErr else { throw CaptureError.osStatus("Creating the aggregate device", err) }
        aggregateID = agg

        err = AudioDeviceCreateIOProcIDWithBlock(&procID, aggregateID, queue) { [weak self] _, inData, _, _, _ in
            guard let self, let fmt = self.format,
                  let buf = AVAudioPCMBuffer(pcmFormat: fmt, bufferListNoCopy: inData, deallocator: nil) else { return }
            self.onBuffer?(buf)
        }
        guard err == noErr else { throw CaptureError.osStatus("Creating the IO proc", err) }
        err = AudioDeviceStart(aggregateID, procID)
        guard err == noErr else { throw CaptureError.osStatus("Starting capture", err) }
    }

    func stop() {
        if aggregateID != kAudioObjectUnknown {
            if let procID { AudioDeviceStop(aggregateID, procID); AudioDeviceDestroyIOProcID(aggregateID, procID) }
            AudioHardwareDestroyAggregateDevice(aggregateID)
        }
        if tapID != kAudioObjectUnknown { AudioHardwareDestroyProcessTap(tapID) }
        procID = nil; aggregateID = AudioObjectID(kAudioObjectUnknown); tapID = AudioObjectID(kAudioObjectUnknown)
    }

    deinit { stop() }

    // MARK: Core Audio helpers

    private static func defaultOutputUID() throws -> String {
        var dev = AudioObjectID(kAudioObjectUnknown)
        var size = UInt32(MemoryLayout<AudioObjectID>.size)
        var addr = AudioObjectPropertyAddress(mSelector: kAudioHardwarePropertyDefaultSystemOutputDevice, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
        let err = AudioObjectGetPropertyData(AudioObjectID(kAudioObjectSystemObject), &addr, 0, nil, &size, &dev)
        guard err == noErr else { throw CaptureError.osStatus("Finding the output device", err) }
        return try readString(dev, kAudioDevicePropertyDeviceUID)
    }

    private static func readArray<T>(_ obj: AudioObjectID, _ sel: AudioObjectPropertySelector) throws -> [T] {
        var addr = AudioObjectPropertyAddress(mSelector: sel, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
        var size: UInt32 = 0
        var err = AudioObjectGetPropertyDataSize(obj, &addr, 0, nil, &size)
        guard err == noErr else { throw CaptureError.osStatus("Reading property size", err) }
        let count = Int(size) / MemoryLayout<T>.stride
        let ptr = UnsafeMutableRawPointer.allocate(byteCount: max(Int(size), 1), alignment: MemoryLayout<T>.alignment)
        defer { ptr.deallocate() }
        err = AudioObjectGetPropertyData(obj, &addr, 0, nil, &size, ptr)
        guard err == noErr else { throw CaptureError.osStatus("Reading property", err) }
        let typed = ptr.bindMemory(to: T.self, capacity: count)
        return Array(UnsafeBufferPointer(start: typed, count: count))
    }

    private static func readString(_ obj: AudioObjectID, _ sel: AudioObjectPropertySelector) throws -> String {
        var addr = AudioObjectPropertyAddress(mSelector: sel, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
        var size = UInt32(MemoryLayout<CFString?>.size)
        var value: Unmanaged<CFString>?
        let err = AudioObjectGetPropertyData(obj, &addr, 0, nil, &size, &value)
        guard err == noErr, let s = value?.takeRetainedValue() else { throw CaptureError.osStatus("Reading string property", err) }
        return s as String
    }
}
