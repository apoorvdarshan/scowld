import AVFoundation
import FluidAudio
import Foundation
import LiteRTLM
import Speech
import os

nonisolated private let logger = Logger(subsystem: "com.apoorvdarshan.Scowld", category: "LocalFriend")

// A conversation that never leaves the device: Apple's speech recognition hears, a
// `LocalBrain` thinks, and Phonon (Apache-2.0) or Supertonic 3 (OpenRAIL-M) speaks, both
// through FluidAudio. `LocalLanguage` has what differs between languages.

/// Speaks the Realtime event vocabulary, so the rest of the app can't tell it from a provider.
nonisolated struct LocalFriendWire: LiveWire {
    let inputSampleRate = 16_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true
    /// Base64 never contains a colon, so this can't be mistaken for audio.
    static let truncatePrefix = "truncate:"

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] { [] }
    func audioMessage(_ pcm16: Data) -> String { pcm16.base64EncodedString() }
    func imageMessages(_ jpeg: Data) -> [String] { [] }
    func textMessages(_ text: String, image: Data?) -> [String] { [] }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { "\(Self.truncatePrefix)\(audioEndMs):\(itemID)" }
    func parse(_ message: String) -> [LiveEvent] {
        message == "ready" ? [.ready] : OpenAIRealtimeWire.parseRealtimeEvent(message)
    }
}

@available(iOS 26.0, macOS 26.0, *)
nonisolated final class LocalFriendSocket: LiveSocket, @unchecked Sendable {
    private let friend: LocalFriend
    private let events: AsyncThrowingStream<String, Error>.Continuation
    private var reader: AsyncThrowingStream<String, Error>.Iterator

    init(config: LiveSessionConfig) {
        let stream = AsyncThrowingStream<String, Error>.makeStream()
        events = stream.continuation
        reader = stream.stream.makeAsyncIterator()
        let friend = LocalFriend(instructions: config.instructions, voice: config.voice, events: stream.continuation)
        self.friend = friend
        Task { await friend.start() }
    }

    func send(_ text: String) async throws {
        if text.hasPrefix(LocalFriendWire.truncatePrefix) {
            let parts = text.split(separator: ":", maxSplits: 2)
            if parts.count == 3, let ms = Int(parts[1]) { await friend.heardOnly(ms, of: String(parts[2])) }
        } else if let pcm = Data(base64Encoded: text), !pcm.isEmpty {
            await friend.hear(pcm)
        }
    }

    func receive() async throws -> String {
        guard let message = try await reader.next() else { throw CancellationError() }
        return message
    }

    func close() {
        events.finish()
        let friend = friend
        Task { await friend.stop() }
    }
}

// MARK: - The voice

/// Phonon, loaded once and kept, since preparing it for the Neural Engine takes a while.
@available(iOS 26.0, macOS 26.0, *)
actor LocalFriendVoice {
    static let shared = LocalFriendVoice()
    /// Out of the caches iOS may empty.
    static let directory = URL.applicationSupportDirectory.appending(path: "LocalVoiceModels/Phonon")

    private var loading: Task<PocketTtsSmallManager, Error>?

    func ready(progress: (@Sendable (Double) -> Void)? = nil) async throws -> PocketTtsSmallManager {
        if let loading { return try await loading.value }
        let task = Task {
            var folder = Self.directory
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            var values = URLResourceValues()
            values.isExcludedFromBackup = true
            try folder.setResourceValues(values)
            let manager = PocketTtsSmallManager(model: .phonon31m)
            try await manager.initialize(directory: folder) { progress?($0.fractionCompleted) }
            return manager
        }
        loading = task
        do { return try await task.value } catch {
            loading = nil
            throw error
        }
    }

    func forget() { loading = nil }
}

// MARK: - The conversation

@available(iOS 26.0, macOS 26.0, *)
actor LocalFriend {
    /// One thing somebody said. A reply remembers when each sentence starts, so an
    /// interruption can cut it back to what was heard.
    private struct Line {
        let isUser: Bool
        var sentences: [(text: String, startMs: Int)]
        var itemID: String?
        var text: String { sentences.map(\.text).joined(separator: " ") }
    }

    private let instructions: String
    private let voice: String
    private let events: AsyncThrowingStream<String, Error>.Continuation
    private var stopped = false

    // Hearing
    private var analyzer: SpeechAnalyzer?
    private var microphone: AsyncStream<AnalyzerInput>.Continuation?
    private var format: AVAudioFormat?
    private var resultsTask: Task<Void, Never>?
    /// What was recognized so far, by when it was said. A newer result replaces the ones it overlaps.
    private var pieces: [(range: CMTimeRange, text: String, isFinal: Bool)] = []
    /// Everything up to here belongs to a turn that was already answered.
    private var answeredThrough = CMTime.zero
    private var samplesHeard: Int64 = 0
    private var lastLoud: Int64 = 0
    private var lastNewWord: Int64 = 0
    private var userIsTalking = false
    private var isClosingTurn = false

    // Better hearing
    private var hearsBetter = false
    /// The latest sound, ending at `samplesHeard`.
    private var recent: [Float] = []
    /// A second opinion asked for in a pause, so it's there when the turn turns out to be over.
    private var guess: (loudUntil: Int64, text: Task<String?, Never>)?

    // Thinking and speaking
    private var lines: [Line] = []
    /// What the user said before a reply that never made a sound.
    private var unanswered = ""
    /// Added to what the user said, for the model only.
    private var guidance = ""
    private var replyNumber = 0
    private var replyTask: Task<Void, Never>?
    private var replyLine: Line?
    private var speaker: (any LocalSpeaker)?
    private var careCount = 0
    private var prepared: (any LocalBrainSession)?
    private let brain = LocalBrain.selected
    private let language = LocalLanguage.active
    private var gemma: Engine?

    private static let sampleRate = 16_000.0

    init(instructions: String, voice: String, events: AsyncThrowingStream<String, Error>.Continuation) {
        self.instructions = instructions
        self.voice = voice
        self.events = events
    }

    // MARK: Start and stop

    func start() async {
        do {
            // Loads the voice, and makes the first reply as quick as the rest.
            let warmUp = try await LocalVoices.speaker(voice: voice, language: language)
            if language.isEnglish {
                await warmUp.cancel()
            } else {
                warmUp.enqueue(language.sayAgain)
                warmUp.finish()
                for try await _ in warmUp.frames {}
            }
            if brain == .gemma {
                let started = ContinuousClock.now
                do {
                    gemma = try await GemmaEngine.shared.ready()
                    LocalFriendTiming.note("gemma loaded in \(started.duration(to: .now))")
                } catch {
                    // Hindi requires this download; the default reply engine cannot take over.
                    if language.needsGemma { throw error }
                    logger.error("[Local] Gemma: \(String(describing: type(of: error)), privacy: .public)")
                    LocalFriendTiming.note("gemma failed, using apple: \(String(describing: type(of: error)))")
                }
                if stopped {
                    gemma = nil
                    return await GemmaEngine.shared.releaseSoon()
                }
            }
            if HearingPack(language).isOn {
                // Not worth waiting for: until it's ready, Apple's recognizer is enough.
                Task { await loadBetterHearing() }
            }
            let transcriber = SpeechTranscriber(
                locale: await language.locale(), transcriptionOptions: [],
                reportingOptions: [.volatileResults, .fastResults], attributeOptions: []
            )
            try await language.installRecognizer(transcriber)
            let analyzer = SpeechAnalyzer(modules: [transcriber], options: .init(priority: .userInitiated, modelRetention: .processLifetime))
            let format = await SpeechAnalyzer.bestAvailableAudioFormat(compatibleWith: [transcriber])
            try await analyzer.prepareToAnalyze(in: format)
            let (stream, continuation) = AsyncStream<AnalyzerInput>.makeStream()
            guard !stopped else { return }
            self.analyzer = analyzer
            self.format = format
            microphone = continuation
            resultsTask = Task { [weak self] in
                do {
                    for try await result in transcriber.results {
                        await self?.recognized(String(result.text.characters), isFinal: result.isFinal, range: result.range)
                    }
                } catch {
                    await self?.fail(error)
                }
            }
            try await analyzer.start(inputSequence: stream)
            await prepareModel()
            events.yield("ready")
        } catch {
            fail(error)
        }
    }

    private func loadBetterHearing() async {
        let started = ContinuousClock.now
        do {
            try await BetterHearingEngine.shared.prepare(HearingPack(language))
            LocalFriendTiming.note("better hearing loaded in \(started.duration(to: .now))")
            hearsBetter = !stopped
        } catch {
            LocalFriendTiming.note("no better hearing: \(String(describing: type(of: error)))")
        }
        if stopped { await BetterHearingEngine.shared.releaseSoon() }
    }

    func stop() async {
        stopped = true
        guess?.text.cancel()
        guess = nil
        recent = []
        if hearsBetter {
            hearsBetter = false
            await BetterHearingEngine.shared.releaseSoon()
        }
        replyTask?.cancel()
        resultsTask?.cancel()
        microphone?.finish()
        await speaker?.cancel()
        await analyzer?.cancelAndFinishNow()
        prepared?.close()
        prepared = nil
        if gemma != nil {
            gemma = nil
            await GemmaEngine.shared.releaseSoon()
        }
    }

    private func fail(_ error: Error) {
        guard !stopped, !(error is CancellationError) else { return }
        logger.error("[Local] \(String(describing: type(of: error)), privacy: .public)")
        events.finish(throwing: LiveSocketError.closed(String(localized: "Scowld Premium is unavailable right now. Try again soon.")))
    }

    // MARK: Hearing

    func hear(_ pcm: Data) {
        guard !stopped, let microphone, let buffer = buffer(from: pcm) else { return }
        let count = pcm.count / 2
        let loudness = pcm.withUnsafeBytes { bytes in
            var sum = 0.0
            for i in 0..<count {
                let value = Double(bytes.loadUnaligned(fromByteOffset: i * 2, as: Int16.self)) / 32_768
                sum += value * value
            }
            return (sum / Double(max(1, count))).squareRoot()
        }
        samplesHeard += Int64(count)
        if loudness > 0.01 { lastLoud = samplesHeard }
        microphone.yield(AnalyzerInput(buffer: buffer))
        if hearsBetter {
            remember(pcm)
            listenAgainInPause()
        }
        closeTurnIfDone()
    }

    private func remember(_ pcm: Data) {
        pcm.withUnsafeBytes { bytes in
            for i in 0..<(pcm.count / 2) {
                recent.append(Float(bytes.loadUnaligned(fromByteOffset: i * 2, as: Int16.self)) / 32_768)
            }
        }
        // Trimmed now and then, since every trim moves all of it.
        let most = Int((HearingPack(language).longestSeconds + 1) * Self.sampleRate)
        if recent.count > most + Int(5 * Self.sampleRate) { recent.removeFirst(recent.count - most) }
    }

    /// The sound of this turn, from a little before its first word. `nil` when it's too long.
    private func turnAudio() -> [Float]? {
        guard let first = pieces.first?.range.start else { return nil }
        let start = max(answeredThrough.seconds, first.seconds - 0.5, 0)
        let count = Int(samplesHeard) - Int(start * Self.sampleRate)
        guard count > 0, count <= recent.count, Double(count) <= HearingPack(language).longestSeconds * Self.sampleRate else { return nil }
        return Array(recent.suffix(count))
    }

    private func listenAgainInPause() {
        guard userIsTalking, !isClosingTurn, guess?.loudUntil != lastLoud,
              Double(samplesHeard - lastLoud) >= 0.3 * Self.sampleRate else { return }
        listenAgain()
    }

    private func listenAgain() {
        guess?.text.cancel()
        guess = nil
        guard let audio = turnAudio() else { return }
        let language = language
        guess = (lastLoud, Task { await BetterHearingEngine.shared.transcribe(audio, language: language) })
    }

    /// Never holds up the reply for long.
    private static func text(of task: Task<String?, Never>, within limit: Duration) async -> String? {
        let first = AsyncStream<String?>.makeStream()
        let answer = Task { first.continuation.yield(await task.value) }
        let timer = Task {
            try? await Task.sleep(for: limit)
            first.continuation.yield(nil)
        }
        defer {
            answer.cancel()
            timer.cancel()
        }
        for await text in first.stream { return text }
        return nil
    }

    private var heardSoFar: String {
        // Silence can come back as stray punctuation before the first word.
        let text = pieces.map(\.text).joined(separator: " ").replacingOccurrences(of: #"\s+"#, with: " ", options: .regularExpression)
        return String(text.drop { !$0.isLetter && !$0.isNumber }).trimmingCharacters(in: .whitespacesAndNewlines)
    }

    /// Letters, since Japanese has no spaces to count words by.
    private static func letterCount(_ text: String) -> Int {
        text.count { $0.isLetter || $0.isNumber }
    }

    private func recognized(_ text: String, isFinal: Bool, range: CMTimeRange) {
        guard !stopped, range.end > answeredThrough else { return }
        let before = heardSoFar
        let overlaps = { (piece: CMTimeRange) in piece.start < range.end && range.start < piece.end }
        let replaced = pieces.filter { overlaps($0.range) }
        pieces.removeAll { overlaps($0.range) }
        // After a long silence, the final text can lose words the quick one had.
        let earlier = replaced.map(\.text).joined(separator: " ")
        let text = isFinal && Double(Self.letterCount(text)) < 0.7 * Double(Self.letterCount(earlier)) ? earlier : text
        if Self.letterCount(text) > 0 {
            pieces.append((range, text.trimmingCharacters(in: .whitespaces), isFinal))
            pieces.sort { $0.range.start < $1.range.start }
        }
        let heard = heardSoFar
        guard heard != before, !heard.isEmpty else { return }
        lastNewWord = samplesHeard
        if !userIsTalking {
            userIsTalking = true
            userSpokeUp()
        }
    }

    // Keep safety signals even when recognition changes or two utterances merge.
    private var pendingCare = false

    /// A finished sentence is answered sooner than one that trails off.
    private func closeTurnIfDone() {
        guard userIsTalking, !isClosingTurn else { return }
        let quiet = Double(samplesHeard - lastLoud) / Self.sampleRate
        let wordless = Double(samplesHeard - lastNewWord) / Self.sampleRate
        let ended = heardSoFar.last.map { ".?!।。？！".contains($0) } ?? false
        guard (quiet >= (ended ? 0.5 : 0.9) && wordless >= 0.25) || wordless >= 1.6 else { return }
        isClosingTurn = true
        let speechEnd = lastLoud
        Task { await closeTurn(speechEnd: speechEnd) }
    }

    private func closeTurn(speechEnd: Int64) async {
        let started = ContinuousClock.now
        let end = CMTime(value: samplesHeard, timescale: CMTimeScale(Self.sampleRate))
        let waited = Double(samplesHeard - speechEnd) / Self.sampleRate
        if hearsBetter, guess?.loudUntil != speechEnd { listenAgain() }
        let again = hearsBetter ? guess : nil
        guess = nil
        try? await analyzer?.finalize(through: end)
        // The last words arrive on the results stream a moment after finalize returns.
        for _ in 0..<15 where pieces.contains(where: { !$0.isFinal }) { try? await Task.sleep(for: .milliseconds(20)) }
        let live = heardSoFar
        pieces.removeAll()
        answeredThrough = end
        userIsTalking = false
        var said = live
        var better: String?
        if let again, !live.isEmpty {
            better = await Self.text(of: again.text, within: .milliseconds(1_200))
            said = BetterHearing.pick(better, over: live, in: language)
        }
        isClosingTurn = false
        guard !stopped, !said.isEmpty else { return }
        // They went on meanwhile: answer both parts together.
        pendingCare = pendingCare || language.isUnsafe(live) || better.map(language.isUnsafe) == true
        guard !userIsTalking else { return unanswered += said + " " }
        let timing = LocalFriendTiming(turnEnd: started, pause: waited, transcribed: ContinuousClock.now, heardAgain: again.map { _ in better != nil })
        reply(to: said, timing: timing)
    }

    private func buffer(from pcm: Data) -> AVAudioPCMBuffer? {
        let frames = AVAudioFrameCount(pcm.count / 2)
        guard frames > 0, let format,
              let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: frames) else { return nil }
        // Apple's recognizer takes 16 kHz mono, the rate the microphone already comes at.
        guard format.sampleRate == Self.sampleRate, format.channelCount == 1 else {
            fail(LiveSocketError.closed("Speech recognition wants \(format)"))
            return nil
        }
        buffer.frameLength = frames
        pcm.withUnsafeBytes { bytes in
            if let target = buffer.int16ChannelData?[0] {
                memcpy(target, bytes.baseAddress!, Int(frames) * 2)
            } else if let target = buffer.floatChannelData?[0] {
                for i in 0..<Int(frames) { target[i] = Float(bytes.loadUnaligned(fromByteOffset: i * 2, as: Int16.self)) / 32_768 }
            }
        }
        return buffer
    }

    // MARK: Interruption

    private func userSpokeUp() {
        events.yield(#"{"type":"input_audio_buffer.speech_started"}"#)
        guard let task = replyTask else { return }
        task.cancel()
        replyTask = nil
        let speaker = speaker
        self.speaker = nil
        Task { await speaker?.cancel() }
        if let line = replyLine, !line.sentences.isEmpty {
            lines.append(line)
            // Closes the turn in the chat; what was really heard follows in `heardOnly`.
            events.yield(#"{"type":"response.done"}"#)
        } else if let asked = lines.last, asked.isUser {
            // They only paused: answer both parts together.
            lines.removeLast()
            unanswered = asked.text + " "
        }
        replyLine = nil
        forgetPrepared()
    }

    /// Keeps only what the user heard of a reply they talked over.
    func heardOnly(_ ms: Int, of itemID: String) {
        guard let index = lines.lastIndex(where: { $0.itemID == itemID }) else { return }
        lines[index].sentences.removeAll { $0.startMs >= ms }
        if lines[index].sentences.isEmpty { lines.remove(at: index) }
        forgetPrepared()
    }

    // MARK: Thinking

    /// A new session starts from what was really said: Apple's model gets one for every
    /// turn, Gemma only after an interruption or when the old one is full.
    private func makeSession(after lines: [Line]) async throws -> any LocalBrainSession {
        let said = lines.map { LocalBrainLine(isUser: $0.isUser, text: $0.text) }
        if let gemma { return try await GemmaBrainSession(engine: gemma, instructions: instructions, lines: said) }
        return AppleBrainSession(instructions: instructions, lines: said)
    }

    private func prepareModel() async {
        guard !stopped, let session = try? await makeSession(after: lines.suffix(24)) else { return }
        // The user may have spoken again meanwhile, which makes this one out of date.
        if !stopped, replyTask == nil, prepared == nil { prepared = session } else { session.close() }
    }

    private func forgetPrepared() {
        prepared?.close()
        prepared = nil
    }

    private func reply(to words: String, timing: LocalFriendTiming) {
        let said = unanswered + words
        unanswered = ""
        replyNumber += 1
        events.yield(LiveJSON.string(["type": "conversation.item.input_audio_transcription.completed", "transcript": said]))
        // A small model can't be trusted with this: one agreed that nobody would notice.
        // So these words are fixed, and the model is told to be careful from then on.
        var fixed: String?
        if pendingCare || language.isUnsafe(said) {
            pendingCare = false
            fixed = language.careReplies[careCount % language.careReplies.count]
            careCount += 1
        }
        guidance = careCount == 0 ? "" : "\n\n(Earlier the user may have been thinking of hurting themselves. Be gentle and serious, tell them they matter, and never joke about it.)"
        let ready = prepared
        prepared = nil
        let before = lines
        lines.append(Line(isUser: true, sentences: [(said, 0)]))
        let id = "local-\(replyNumber)"
        replyLine = Line(isUser: false, sentences: [], itemID: id)
        replyTask = Task { await answer(said, id: id, ready: ready, before: before, fixed: fixed, timing: timing) }
    }

    private func answer(_ said: String, id: String, ready: (any LocalBrainSession)?, before: [Line], fixed: String?, timing: LocalFriendTiming) async {
        var timing = timing
        var session = ready
        if fixed != nil {
            // The model never heard this turn, so the next one starts from the lines.
            session?.close()
            session = nil
        }
        do {
            let speaker = try await LocalVoices.speaker(voice: voice, language: language)
            guard !Task.isCancelled else {
                session?.close()
                return await speaker.cancel()
            }
            self.speaker = speaker
            let script = LocalFriendScript(language)
            let start = timing
            async let spoken: LocalFriendTiming = say(script, from: speaker, id: id, timing: start)
            if let fixed {
                script.started()
                script.add(fixed, to: speaker)
                script.end()
            } else { do {
                if session == nil { session = try await makeSession(after: before.suffix(24)) }
                if let session { try await think(said, session: session, script: script, speaker: speaker) }
            } catch {
                guard !Task.isCancelled, !(error is CancellationError) else { throw CancellationError() }
                logger.error("[Local] Model: \(String(describing: type(of: error)), privacy: .public)")
                LocalFriendTiming.note("model error: \(String(describing: type(of: error)))")
                session?.close()
                session = nil
                if script.isEmpty {
                    // Too long to remember, or something Apple's model won't talk about.
                    do {
                        let fresh = try await makeSession(after: before.suffix(2))
                        session = fresh
                        try await think(said, session: fresh, script: script, speaker: speaker)
                    } catch {
                        guard !Task.isCancelled else { throw CancellationError() }
                        script.add(language.notSure, to: speaker)
                    }
                }
            } }
            if script.isEmpty { script.add(language.sayAgain, to: speaker) }
            speaker.finish()
            timing = try await spoken
            timing.written = script.finished
            guard !Task.isCancelled, let line = replyLine, line.itemID == id else {
                session?.close()
                return
            }
            timing.save()
            lines.append(line)
            replyLine = nil
            replyTask = nil
            self.speaker = nil
            events.yield(#"{"type":"response.done"}"#)
            if let session, session.canContinue {
                prepared = session
            } else {
                session?.close()
                await prepareModel()
            }
        } catch {
            session?.close()
            guard !Task.isCancelled else { return }
            fail(error)
        }
    }

    /// Hands each sentence to the voice as soon as the model has finished it.
    private func think(_ said: String, session: any LocalBrainSession, script: LocalFriendScript, speaker: any LocalSpeaker) async throws {
        var taken = 0
        var text = ""
        for try await written in session.reply(to: said + guidance) {
            try Task.checkCancellation()
            text = written
            script.started()
            while let end = LocalFriendScript.sentenceEnd(in: text, from: taken) {
                script.add(LocalFriendScript.slice(text, taken, end), to: speaker)
                taken = end
            }
        }
        try Task.checkCancellation()
        script.add(LocalFriendScript.slice(text, taken, text.count), to: speaker)
        script.end()
    }

    // MARK: Speaking

    static func pcm16(_ samples: [Float]) -> Data {
        samples.map { Int16(max(-1, min(1, $0)) * 32_767).littleEndian }.withUnsafeBytes { Data($0) }
    }

    private func say(_ script: LocalFriendScript, from speaker: any LocalSpeaker, id: String, timing: LocalFriendTiming) async throws -> LocalFriendTiming {
        var timing = timing
        var samples = 0
        var sentence = -1
        for try await frame in speaker.frames {
            try Task.checkCancellation()
            guard replyLine?.itemID == id else { throw CancellationError() }
            if timing.firstSound == nil {
                timing.firstSound = .now
                timing.firstWord = script.firstWord
            }
            if frame.index != sentence {
                sentence = frame.index
                if let text = script.sentence(sentence) {
                    replyLine?.sentences.append((text, samples * 1000 / 24_000))
                    events.yield(LiveJSON.string(["type": "response.audio_transcript.delta", "delta": text + " "]))
                }
            }
            samples += frame.samples.count
            let pcm = Self.pcm16(frame.samples)
            events.yield(LiveJSON.string(["type": "response.audio.delta", "item_id": id, "delta": pcm.base64EncodedString()]))
        }
        timing.lastSound = .now
        timing.audioSeconds = Double(samples) / 24_000
        return timing
    }
}

// MARK: - Sentences

/// The sentences of one reply, in the order the voice gets them.
@available(iOS 26.0, macOS 26.0, *)
nonisolated final class LocalFriendScript: @unchecked Sendable {
    private let lock = NSLock()
    private let language: LocalLanguage
    private var sentences: [String] = []
    private var first: ContinuousClock.Instant?
    private var last: ContinuousClock.Instant?

    init(_ language: LocalLanguage) { self.language = language }

    var isEmpty: Bool { lock.withLock { sentences.isEmpty } }
    var firstWord: ContinuousClock.Instant? { lock.withLock { first } }
    var finished: ContinuousClock.Instant? { lock.withLock { last } }
    func started() { lock.withLock { if first == nil { first = .now } } }
    func end() { lock.withLock { last = .now } }
    func sentence(_ index: Int) -> String? { lock.withLock { sentences.indices.contains(index) ? sentences[index] : nil } }

    func add(_ raw: String, to speaker: any LocalSpeaker) {
        let text = Self.speakable(raw)
        guard text.contains(where: { $0.isLetter || $0.isNumber }), !language.isCruel(text) else { return }
        lock.withLock { sentences.append(text) }
        speaker.enqueue(text)
    }

    /// Where the next finished sentence stops, or nil while the model is still writing it.
    static func sentenceEnd(in text: String, from start: Int) -> Int? {
        let characters = Array(text.dropFirst(start))
        for (index, character) in characters.enumerated() where ".!?…\n।。！？".contains(character) {
            // Nothing else is written with these, and Japanese puts no space after them.
            let isPlain = "\n।。！？".contains(character)
            guard index + 1 < characters.count, characters[index + 1].isWhitespace || isPlain else { continue }
            // "Aww!" on its own sounds clipped; it goes with what follows.
            guard characters[...index].filter(\.isLetter).count >= ("。！？".contains(character) ? 3 : 6) else { continue }
            return start + index + 1
        }
        return nil
    }

    static func slice(_ text: String, _ start: Int, _ end: Int) -> String {
        String(text.dropFirst(start).prefix(max(0, end - start)))
    }

    /// Drops what a voice shouldn't read: stage directions, markdown and emoji.
    static func speakable(_ text: String) -> String {
        var text = text.replacingOccurrences(of: #"\*[^*]{1,60}\*(?=\s|$)|\[[^\]]*\]|\([^)]*\)"#, with: "", options: .regularExpression)
        text.removeAll { character in
            "*_#`~\"“”".contains(character)
                || character.unicodeScalars.contains { $0.properties.isEmojiPresentation || $0.value == 0xFE0F }
        }
        return text.replacingOccurrences(of: #"\s+"#, with: " ", options: .regularExpression)
            .trimmingCharacters(in: .whitespaces)
    }
}

// MARK: - Timings

/// How long each part of a turn took. Saved without a word of what was said.
@available(iOS 26.0, macOS 26.0, *)
nonisolated struct LocalFriendTiming: Sendable {
    let turnEnd: ContinuousClock.Instant
    /// Silence that had to pass before the turn counted as over.
    let pause: Double
    let transcribed: ContinuousClock.Instant
    /// Whether better hearing answered in time; `nil` when it's off.
    var heardAgain: Bool?
    var firstWord: ContinuousClock.Instant?
    var firstSound: ContinuousClock.Instant?
    var written: ContinuousClock.Instant?
    var lastSound: ContinuousClock.Instant?
    var audioSeconds = 0.0

    static let file = URL.applicationSupportDirectory.appending(path: "LocalVoiceModels/timings.txt")

    func save() {
        let ms = { (instant: ContinuousClock.Instant?) -> Int in
            instant.map { Int((turnEnd.duration(to: $0) / .milliseconds(1)).rounded()) } ?? -1
        }
        Self.note("\(LocalBrain.selected.rawValue) | pause \(Int(pause * 1000)) | heard +\(ms(transcribed))\(heardAgain.map { $0 ? " twice" : " once" } ?? "") | first word +\(ms(firstWord)) | first sound +\(ms(firstSound)) | written +\(ms(written)) | spoken +\(ms(lastSound)) for \(Int(audioSeconds * 1000)) of audio")
    }

    static func note(_ line: String) {
        logger.info("[Local] \(line, privacy: .public)")
        let entry = Data("\(Date().formatted(.iso8601)) \(line)\n".utf8)
        if let handle = try? FileHandle(forWritingTo: file) {
            defer { try? handle.close() }
            _ = try? handle.seekToEnd()
            try? handle.write(contentsOf: entry)
        } else {
            try? entry.write(to: file)
        }
    }
}
