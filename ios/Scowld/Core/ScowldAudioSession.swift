import AVFoundation
import os

private let audioSessionLogger = Logger(subsystem: "com.apoorvdarshan.Scowld", category: "AudioSession")

enum ScowldAudioSession {
    /// Plain playback for voice previews and between conversations. Bluetooth
    /// headphones are used automatically: `.allowBluetoothA2DP` is only valid with
    /// `.playAndRecord`, and passing it here makes iOS reject the whole category
    /// (OSStatus -50).
    static func activatePlayback() throws {
        let session = AVAudioSession.sharedInstance()
        try session.setCategory(.playback, mode: .default, options: [])
        try session.setActive(true)
    }

    static func returnToPlayback() {
        do {
            try activatePlayback()
        } catch {
            audioSessionLogger.error("[Audio] Couldn't return to playback: \(error.localizedDescription)")
        }
    }
}
