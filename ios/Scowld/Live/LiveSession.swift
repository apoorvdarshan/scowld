import Foundation
import os

nonisolated private let logger = Logger(subsystem: "com.apoorvdarshan.Scowld", category: "LiveSession")

/// One live speech-to-speech connection to a provider.
///
/// Messages go out in the order they are sent. Until the provider is ready, they
/// wait in a queue; microphone audio in that queue is capped, so a slow connection
/// keeps only the most recent few seconds of speech. Events arrive on a background
/// thread through `onEvent`.
nonisolated final class LiveSession: @unchecked Sendable {
    typealias SocketFactory = @Sendable (URLRequest) -> any LiveSocket

    /// Audio waiting for a connection beyond this is dropped, oldest first.
    static let maximumQueuedAudioBytes = 24_000 * 2 * 6 // six seconds at 24 kHz

    let config: LiveSessionConfig
    let wire: any LiveWire

    private let makeSocket: SocketFactory
    private let onEvent: @Sendable (LiveEvent) -> Void

    private let lock = NSLock()
    private var socket: (any LiveSocket)?
    private var outbox: AsyncStream<String>.Continuation?
    private var connection = 0
    private var isReady = false
    private var isClosed = false
    private var queued: [(message: String, audioBytes: Int)] = []
    private var replyGenerating = false
    private var replyPlaying = false
    private var protectedUntil: TimeInterval = 0
    private var hasEmittedAudio = false
    private var queuedAudioBytes = 0
    private var resumptionHandle: String?

    init(
        config: LiveSessionConfig,
        wire: any LiveWire,
        makeSocket: @escaping SocketFactory = { URLSessionLiveSocket(request: $0) },
        onEvent: @escaping @Sendable (LiveEvent) -> Void
    ) {
        self.config = config
        self.wire = wire
        self.makeSocket = makeSocket
        self.onEvent = onEvent
    }

    func connect() {
        if let eleven = wire as? ElevenRealtimeWire {
            Task { [weak self, config] in
                do {
                    let request = try await eleven.authorizedRequest(for: config)
                    self?.open { self?.makeSocket(request) }
                } catch {
                    self?.connectionFailed(0, error)
                }
            }
        } else {
            do {
                if let nova = wire as? NovaWire {
                    let socket = try NovaSocket(config: config, closingMessages: nova.closingMessages)
                    open { socket }
                } else if wire is LocalFriendWire {
                    guard #available(iOS 26.0, *) else { throw LiveSocketError.closed("Scowld Local needs iOS 26.") }
                    let socket = LocalFriendSocket(config: config)
                    open { socket }
                } else if wire is LocalAudioWire {
                    let socket = try LocalAudioSocket(config: config)
                    open { socket }
                } else {
                    let request = try wire.request(for: config)
                    open { makeSocket(request) }
                }
            } catch { connectionFailed(0, error) }
        }
    }

    func send(audio pcm16: Data) {
        guard !pcm16.isEmpty else { return }
        let silence = !config.allowsInterruption && lock.withLock {
            replyGenerating || replyPlaying || ProcessInfo.processInfo.systemUptime < protectedUntil
        }
        // Keep realtime audio clocks moving, but never replay speech from a protected reply.
        let input = silence ? Data(repeating: 0, count: pcm16.count) : pcm16
        enqueue(wire.audioMessage(input), audioBytes: input.count)
    }

    func protectReplyPlayback(_ chunk: LipSyncChunk) {
        guard !config.allowsInterruption else { return }
        if config.provider == .openaiLive {
            // GPT-Live can stream silence and has no turn-complete event. Protect
            // audible output on the playback timeline, including short speech gaps.
            guard let lastSpeech = chunk.levels.lastIndex(where: { $0 > 0.005 }) else { return }
            let end = ProcessInfo.processInfo.systemUptime + chunk.delay + Double(lastSpeech + 1) * chunk.step
            lock.withLock { protectedUntil = max(protectedUntil, end + 0.3) }
        } else {
            lock.withLock { replyGenerating = true; replyPlaying = true }
        }
    }

    func finishReplyPlayback() {
        lock.withLock { replyPlaying = false }
    }

    func finishReplyGeneration() {
        lock.withLock { replyGenerating = false }
    }

    func send(text: String, image: Data? = nil) {
        for message in wire.textMessages(text, image: image) {
            enqueue(message, audioBytes: 0)
        }
    }

    func send(image jpeg: Data) {
        // Qwen rejects a frame until at least one microphone packet has been sent.
        if wire is QwenWire, !lock.withLock({ hasEmittedAudio }) { return }
        for message in wire.imageMessages(jpeg) {
            enqueue(message, audioBytes: 0)
        }
    }

    /// Tells the provider how much of reply `itemID` the user heard before speaking over it.
    func truncate(itemID: String, audioEndMs: Int) {
        guard let message = wire.truncateMessage(itemID: itemID, audioEndMs: audioEndMs) else { return }
        enqueue(message, audioBytes: 0)
    }

    func close() {
        let (socket, outbox): ((any LiveSocket)?, AsyncStream<String>.Continuation?) = lock.withLock {
            isClosed = true
            connection += 1
            queued.removeAll()
            queuedAudioBytes = 0
            defer { self.socket = nil; self.outbox = nil }
            return (self.socket, self.outbox)
        }
        outbox?.finish()
        socket?.close()
    }

    // MARK: - Connection

    private func open(_ createSocket: () -> (any LiveSocket)?) {
        let (stream, continuation) = AsyncStream<String>.makeStream()
        let opened: (id: Int, socket: any LiveSocket, handle: String?)? = lock.withLock {
            guard !isClosed else { return nil }
            connection += 1
            isReady = false
            guard let socket = createSocket() else { return nil }
            self.socket = socket
            self.outbox = continuation
            return (connection, socket, resumptionHandle)
        }
        guard let opened else {
            continuation.finish()
            return
        }

        // Sender: one consumer keeps messages in order.
        Task { [weak self] in
            for await message in stream {
                do {
                    try await opened.socket.send(message)
                } catch {
                    self?.connectionFailed(opened.id, error)
                    return
                }
            }
        }

        for message in wire.setupMessages(for: config, resumptionHandle: opened.handle) {
            continuation.yield(message)
        }
        if !wire.waitsForSetupAcknowledgement {
            markReady(opened.id)
        }

        // Receiver.
        Task { [weak self] in
            while true {
                let text: String
                do {
                    text = try await opened.socket.receive()
                } catch {
                    self?.connectionFailed(opened.id, error)
                    return
                }
                guard let self else { return }
                for event in self.wire.parse(text) {
                    self.handle(event, connection: opened.id)
                }
            }
        }
    }

    private func handle(_ event: LiveEvent, connection id: Int) {
        guard lock.withLock({ id == connection && !isClosed }) else { return }
        switch event {
        case .ready:
            markReady(id)
        case .resumptionHandle(let handle):
            lock.withLock { resumptionHandle = handle }
        case .goAway:
            reconnect(from: id)
        default:
            onEvent(event)
        }
    }

    private func markReady(_ id: Int) {
        let ready = lock.withLock {
            guard id == connection, !isClosed, !isReady, let outbox else { return false }
            for entry in queued { outbox.yield(entry.message) }
            hasEmittedAudio = queuedAudioBytes > 0
            queued.removeAll()
            queuedAudioBytes = 0
            isReady = true
            return true
        }
        guard ready else { return }
        onEvent(.ready)
    }

    // Locks by hand rather than with `withLock`: the closure version crashed the
    // Swift 6.3 compiler (Xcode 26).
    private func enqueue(_ message: String, audioBytes: Int) {
        lock.lock()
        if isClosed {
            lock.unlock()
            return
        }
        if isReady, let outbox {
            outbox.yield(message)
            if audioBytes > 0 { hasEmittedAudio = true }
            lock.unlock()
            return
        }
        queued.append((message, audioBytes))
        queuedAudioBytes += audioBytes
        dropOldestQueuedAudio()
        lock.unlock()
    }

    /// Keeps only the latest few seconds of speech while waiting; other messages
    /// stay. Called with the lock held.
    private func dropOldestQueuedAudio() {
        // Meta hangs up on a client that sends far more audio at once than one can speak.
        let limit = wire is MetaVoiceWire ? Self.maximumQueuedAudioBytes / 3 : Self.maximumQueuedAudioBytes
        var index = 0
        while queuedAudioBytes > limit, index < queued.count {
            if queued[index].audioBytes > 0 {
                queuedAudioBytes -= queued[index].audioBytes
                queued.remove(at: index)
            } else {
                index += 1
            }
        }
    }

    /// Gemini asks clients to move to a new connection before it closes one; the
    /// resumption handle carries the conversation over.
    private func reconnect(from id: Int) {
        let old: ((any LiveSocket)?, AsyncStream<String>.Continuation?)? = lock.withLock {
            guard id == connection, !isClosed else { return nil }
            // Retire the old connection first, so its closing can't end the session.
            connection += 1
            isReady = false
            defer { socket = nil; outbox = nil }
            return (socket, outbox)
        }
        guard let (socket, outbox) = old else { return }
        logger.info("[Live] Moving to a new connection")
        outbox?.finish()
        socket?.close()
        connect()
    }

    private func connectionFailed(_ id: Int, _ error: Error) {
        let shouldReport = lock.withLock {
            guard id == connection, !isClosed else { return false }
            isClosed = true
            return true
        }
        guard shouldReport else { return }
        logger.error("[Live] Connection ended: \(error.localizedDescription, privacy: .public)")
        let socket = lock.withLock { () -> (any LiveSocket)? in
            defer { self.socket = nil; self.outbox = nil }
            return self.socket
        }
        socket?.close()
        onEvent(.closed(error.localizedDescription))
    }
}
