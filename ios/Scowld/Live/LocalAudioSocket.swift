import Foundation
import LocalVoice

nonisolated struct LocalAudioWire: LiveWire {
    let inputSampleRate = 16_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true
    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] { [] }
    func audioMessage(_ pcm16: Data) -> String { pcm16.base64EncodedString() }
    func imageMessages(_ jpeg: Data) -> [String] { [] }
    func textMessages(_ text: String, image: Data?) -> [String] { [] }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { nil }
    func parse(_ message: String) -> [LiveEvent] {
        if message == "ready" { return [.ready] }
        return OpenAIRealtimeWire.parseRealtimeEvent(message)
    }
}

/// Capture and inference have independent queues: speaking over a reply cancels generation.
nonisolated final class LocalAudioSocket: LiveSocket, @unchecked Sendable {
    private let queue = DispatchQueue(label: "Scowld.LFM.inference", qos: .userInitiated)
    private let lock = NSLock()
    private var closed = false
    private var generation = 0
    private let allowsInterruption: Bool
    private var generatingReply = false
    private var engine: LFMAudio? // inference queue only
    private let events: AsyncThrowingStream<String, Error>.Continuation
    private var reader: AsyncThrowingStream<String, Error>.Iterator
    private let instructions: String
    // These buffers belong only to the session's serial sender.
    private var speech = Data()
    private var leading = Data()
    private var quietBytes = 0
    private var history = "" // inference queue only

    init(config: LiveSessionConfig) throws {
        guard LFMFiles.installed else { throw LiveSocketError.closed("Download LFM3 in Settings first.") }
        let stream = AsyncThrowingStream<String, Error>.makeStream()
        events = stream.continuation
        reader = stream.stream.makeAsyncIterator()
        instructions = config.instructions
        allowsInterruption = config.allowsInterruption
        queue.async { [self] in
            guard !lock.withLock({ closed }) else { return }
            let files = LFMFiles.assets.map { LFMFiles.directory.appending(path: $0.name).path }
            engine = LFMAudio(model: files[0], projector: files[1])
            guard engine != nil else { events.finish(throwing: LiveSocketError.closed("Could not load LFM3. Check available memory and your model download.")); return }
            events.yield("ready")
        }
    }
    func close() {
        lock.withLock { closed = true }
        events.finish()
        queue.async { [self] in engine = nil }
    }
    func receive() async throws -> String {
        guard let message = try await reader.next() else { throw CancellationError() }
        return message
    }
    func send(_ text: String) async throws {
        guard !lock.withLock({ closed || (!allowsInterruption && generatingReply) }), let pcm = Data(base64Encoded: text), !pcm.isEmpty else { return }
        let rms = pcm.withUnsafeBytes { bytes in
            var sum = 0.0
            for i in stride(from: 0, to: bytes.count - 1, by: 2) {
                let value = Double(bytes.loadUnaligned(fromByteOffset: i, as: Int16.self)) / 32768
                sum += value * value
            }
            return sqrt(sum / Double(max(1, bytes.count / 2)))
        }
        if rms > 0.012 {
            if speech.isEmpty {
                lock.withLock { generation += 1 }
                events.yield(#"{"type":"input_audio_buffer.speech_started"}"#)
                speech = leading
                leading.removeAll()
            }
            quietBytes = 0
        } else if speech.isEmpty {
            leading.append(pcm)
            leading = leading.suffix(6_400)
            return
        } else { quietBytes += pcm.count }
        speech.append(pcm)
        guard quietBytes >= 19_200 || speech.count >= 16_000 * 2 * 20 else { return }
        let utterance = speech
        speech.removeAll(); quietBytes = 0
        let id = lock.withLock {
            generatingReply = true
            return generation
        }
        queue.async { [self] in respond(to: utterance, generation: id) }
    }
    /// What precedes the user's spoken words. Liquid asks to keep the system prompt exactly
    /// like this, and to give any further instructions in the user turn.
    static func prompt(instructions: String, history: String) -> String {
        "<|im_start|>system\nRespond with interleaved text and audio.<|im_end|>\n\(history)<|im_start|>user\n\(instructions.suffix(5000))\n\n"
    }
    private func respond(to pcm: Data, generation id: Int) {
        defer { lock.withLock { if generation == id { generatingReply = false } } }
        let cancelled = { [self] in lock.withLock { closed || generation != id } }
        guard !cancelled(), let engine else { return }
        var transcript = Data()
        let prompt = Self.prompt(instructions: instructions, history: history)
        let ok = engine.reply(to: pcm, prompt: prompt, cancelled: cancelled) { [self] audio, text in
            guard !cancelled() else { return }
            transcript.append(text)
            if !audio.isEmpty { events.yield(LiveJSON.string(["type": "response.audio.delta", "delta": audio.base64EncodedString()])) }
        }
        guard !cancelled() else { return }
        if !ok { events.finish(throwing: LiveSocketError.closed("LFM3 couldn't finish this reply on this device.")); return }
        let reply = String(decoding: transcript, as: UTF8.self)
        history = String((history + "<|im_start|>assistant\n" + reply + "<|im_end|>\n").suffix(2500))
        events.yield(LiveJSON.string(["type": "response.audio_transcript.delta", "delta": reply]))
        events.yield(#"{"type":"response.done"}"#)
    }
}
