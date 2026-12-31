import Foundation
import Observation

/// Plays a short line in one of Scowld Local's voices, made on the device.
@MainActor @Observable final class LocalVoicePreviewer {
    /// The voice being prepared or played.
    private(set) var voice: String?
    private(set) var isPlaying = false
    private(set) var failed = false

    @ObservationIgnored private var task: Task<Void, Never>?
    @ObservationIgnored private var audio: (any LiveAudioIO)?

    func toggle(_ voice: String, name: String) {
        let wasOn = self.voice == voice
        stop()
        guard !wasOn, #available(iOS 26.0, *) else { return }
        self.voice = voice
        failed = false
        let language = LocalLanguage.chosen
        task = Task {
            do {
                let speaker = try await LocalVoices.speaker(voice: voice, language: language)
                if language.isEnglish { speaker.enqueue("Hi, I'm \(name)! This is my voice.") }
                for line in language.preview { speaker.enqueue(line) }
                speaker.finish()
                var pcm = Data()
                for try await frame in speaker.frames { pcm.append(LocalFriend.pcm16(frame.samples)) }
                try Task.checkCancellation()
                let audio = LiveAudioEngine()
                self.audio = audio
                audio.onPlaybackFinished = { [weak self] in self?.stop() }
                audio.onInterrupted = { [weak self] in self?.stop() }
                try audio.start(inputSampleRate: 16_000, outputSampleRate: 24_000, microphone: false)
                isPlaying = audio.play(pcm) != nil
                if !isPlaying { throw LiveSocketError.unexpectedMessage }
            } catch {
                guard !Task.isCancelled else { return }
                stop()
                failed = true
            }
        }
    }

    func stop() {
        task?.cancel()
        task = nil
        audio?.onPlaybackFinished = nil
        audio?.stop()
        audio = nil
        voice = nil
        isPlaying = false
    }
}
