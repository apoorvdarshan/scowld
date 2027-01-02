import CryptoKit
import Foundation
import FoundationModels
import LiteRTLM
import os

/// Who thinks up the replies in On Device mode.
nonisolated enum LocalBrain: String, CaseIterable, Sendable {
    /// Apple's own model, already on the device.
    case apple
    /// Gemma 4 E2B (Apache-2.0), a download that is smarter and takes more battery.
    case gemma

    static let defaultsKey = "local_brain"

    /// Gemma needs a device with 8 GB of memory, which reports a little less.
    static var offered: [LocalBrain] {
        ProcessInfo.processInfo.physicalMemory > 7_000_000_000 ? allCases : [.apple]
    }

    /// Apple's, unless Gemma was chosen and is still here.
    static var selected: LocalBrain {
        if LocalLanguage.active.needsGemma { return .gemma }
        let saved = UserDefaults.standard.string(forKey: defaultsKey).flatMap(LocalBrain.init) ?? .apple
        return saved == .gemma && offered.contains(.gemma) && GemmaFile.installed ? .gemma : .apple
    }
}

/// One exchange with a model. The text that arrives is everything written so far.
@available(iOS 26.0, macOS 26.0, *)
nonisolated protocol LocalBrainSession: Sendable {
    func reply(to text: String) -> AsyncThrowingStream<String, Error>
    /// Whether the next turn can go to this session too, because it remembers this one.
    var canContinue: Bool { get }
    func close()
}

/// What was said before, for a session to start from.
nonisolated struct LocalBrainLine: Sendable {
    let isUser: Bool
    let text: String
}

// MARK: - Apple's model

@available(iOS 26.0, macOS 26.0, *)
nonisolated final class AppleBrainSession: LocalBrainSession, @unchecked Sendable {
    private let session: LanguageModelSession
    let canContinue = false

    init(instructions: String, lines: [LocalBrainLine]) {
        let segment = { (text: String) in [Transcript.Segment.text(.init(content: text))] }
        var entries: [Transcript.Entry] = [.instructions(.init(segments: segment(instructions), toolDefinitions: []))]
        for line in lines {
            entries.append(line.isUser
                ? .prompt(.init(segments: segment(line.text)))
                : .response(.init(assetIDs: [], segments: segment(line.text))))
        }
        // Loosened for a companion that talks about feelings; Apple's own limits still apply.
        let model = SystemLanguageModel(guardrails: .permissiveContentTransformations)
        session = LanguageModelSession(model: model, transcript: Transcript(entries: entries))
        session.prewarm()
    }

    func reply(to text: String) -> AsyncThrowingStream<String, Error> {
        let session = session
        return AsyncThrowingStream { continuation in
            let task = Task {
                do {
                    for try await partial in session.streamResponse(to: text, options: GenerationOptions(temperature: 0.7, maximumResponseTokens: 260)) {
                        continuation.yield(partial.content)
                    }
                    continuation.finish()
                } catch { continuation.finish(throwing: error) }
            }
            continuation.onTermination = { _ in task.cancel() }
        }
    }

    func close() {}
}

// MARK: - Gemma

@available(iOS 26.0, macOS 26.0, *)
nonisolated final class GemmaBrainSession: LocalBrainSession, @unchecked Sendable {
    private let conversation: Conversation
    /// Past this the conversation is rebuilt from its latest lines.
    private static let tokenLimit = 3_000
    /// Without this on every turn, Gemma talks for a paragraph.
    private let reminder: String

    init(engine: Engine, instructions: String, lines: [LocalBrainLine]) async throws {
        let language = LocalLanguage.active
        reminder = "\n\n(Answer in one or two short spoken sentences, unless they asked for a story.\(language.isEnglish ? "" : " " + language.instruction))"
        conversation = try await engine.createConversation(with: ConversationConfig(
            systemMessage: Message(instructions, role: .system),
            initialMessages: lines.map { Message($0.text, role: $0.isUser ? .user : .model) },
            samplerConfig: try SamplerConfig(topK: 64, topP: 0.95, temperature: 0.7, seed: Int.random(in: 1...1_000_000)),
            thinkingConfig: ThinkingConfig(enableThinking: false)
        ))
    }

    var canContinue: Bool {
        conversation.isAlive && ((try? conversation.getTokenCount()) ?? .max) < Self.tokenLimit
    }

    func reply(to text: String) -> AsyncThrowingStream<String, Error> {
        let conversation = conversation
        let reminder = reminder
        return AsyncThrowingStream { continuation in
            let task = Task {
                do {
                    var written = ""
                    for try await piece in conversation.sendMessageStream(Message(text + reminder), maxOutputTokens: 300) {
                        written += piece.toString
                        continuation.yield(written)
                    }
                    continuation.finish()
                } catch { continuation.finish(throwing: error) }
            }
            continuation.onTermination = { reason in
                guard case .cancelled = reason else { return }
                task.cancel()
                // The engine keeps writing until it's told to stop.
                try? conversation.cancel()
            }
        }
    }

    func close() { conversation.close() }
}

/// Gemma's engine. Loading takes seconds and about 1.5 GB of memory, so it's kept for a
/// while after a conversation and then let go.
@available(iOS 26.0, macOS 26.0, *)
actor GemmaEngine {
    static let shared = GemmaEngine()
    private var engine: Engine?
    private var loading: Task<Engine, Error>?
    private var release: Task<Void, Never>?

    func ready() async throws -> Engine {
        release?.cancel()
        if let engine { return engine }
        if let loading { return try await loading.value }
        let task = Task {
            var failure: Error = LiveSocketError.closed("There isn't enough free memory for smarter replies. Close Scowld completely, open it and try again.")
            for backend in Self.backends(availableMemory: Self.availableMemory) {
                do {
                    let cache = GemmaFile.directory.appending(path: backend == .gpu ? "cache" : "cache-cpu")
                    try FileManager.default.createDirectory(at: cache, withIntermediateDirectories: true)
                    let engine = Engine(engineConfig: try EngineConfig(
                        modelPath: GemmaFile.url.path, backend: backend, maxNumTokens: 4_096, cacheDir: cache.path
                    ))
                    try await engine.initialize()
                    return engine
                } catch { failure = error }
            }
            throw failure
        }
        loading = task
        defer { loading = nil }
        let loaded = try await task.value
        engine = loaded
        return loaded
    }

    /// What fits in the memory iOS still allows, the quickest first. Going over it closes the
    /// app, and no error can be caught then. The figures are Google's for an iPhone, plus room
    /// for the rest of the app. 0 means the limit isn't known, as on a Mac.
    static func backends(availableMemory: Int) -> [Backend] {
        guard availableMemory > 0 else { return [.gpu, .cpu()] }
        let usable = availableMemory - 512 * 1_024 * 1_024
        return (usable >= 1_450_000_000 ? [.gpu] : []) + (usable >= 607_000_000 ? [.cpu()] : [])
    }

    private static var availableMemory: Int {
        #if os(iOS)
        os_proc_available_memory()
        #else
        0
        #endif
    }

    func releaseSoon() {
        release?.cancel()
        release = Task {
            try? await Task.sleep(for: .seconds(120))
            if !Task.isCancelled { engine = nil }
        }
    }

    func releaseNow() {
        release?.cancel()
        engine = nil
    }
}

// MARK: - Gemma's file

/// The model file, pinned to one version and checked before it's used.
nonisolated enum GemmaFile {
    static let bytes: Int64 = 2_481_831_936
    private static let hash = "3bbd6af6e175fec302cf1a0ebbbf13a0dd15a446215e20abec980042d9f27415"
    private static let remote = URL(string: "https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/c6a1202a829ddd234650c1adaebfa7215c935c8b/gemma-4-E2B-it.litertlm")!
    static let directory = URL.applicationSupportDirectory.appending(path: "LocalVoiceModels/Gemma")
    static let url = directory.appending(path: "gemma-4-E2B-it.litertlm")

    static var installed: Bool {
        (try? URL(filePath: url.path).resourceValues(forKeys: [.fileSizeKey]).fileSize) == Int(bytes)
    }

    static func download(progress: @escaping @Sendable (Double) -> Void) async throws {
        let files = FileManager.default
        var folder = directory
        try files.createDirectory(at: folder, withIntermediateDirectories: true)
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try folder.setResourceValues(values)
        let staged = folder.appending(path: "downloading")
        try? files.removeItem(at: staged)
        defer { try? files.removeItem(at: staged) }

        // A download that was cut off goes on where it stopped.
        let saved = folder.appending(path: "resume")
        let resume = try? Data(contentsOf: saved)
        try? files.removeItem(at: saved)
        let download = { FileDownload(destination: staged, resumeFile: saved) { progress(min(1, Double($0) / Double(bytes))) } }
        do { try await download().run(remote, resuming: resume) } catch {
            // The saved part can be too old to go on with.
            guard resume != nil, !Task.isCancelled, (error as? URLError)?.code == .badServerResponse else { throw error }
            try? files.removeItem(at: staged)
            try await download().run(remote, resuming: nil)
        }
        guard try FileDigest.sha256(of: staged) == hash else { throw URLError(.cannotDecodeContentData) }
        try? files.removeItem(at: url)
        try files.moveItem(at: staged, to: url)
    }
}

nonisolated enum FileDigest {
    static func sha256(of url: URL) throws -> String {
        let handle = try FileHandle(forReadingFrom: url)
        defer { try? handle.close() }
        var digest = SHA256()
        var isAtEnd = false
        while !isAtEnd {
            try Task.checkCancellation()
            // Frees each piece before the next one. Otherwise the whole file stays in memory
            // until the end, and iOS closes the app.
            try autoreleasepool {
                guard let data = try handle.read(upToCount: 1 << 22), !data.isEmpty else { return isAtEnd = true }
                digest.update(data: data)
            }
        }
        return digest.finalize().map { String(format: "%02x", $0) }.joined()
    }
}

nonisolated final class FileDownload: NSObject, URLSessionDownloadDelegate, @unchecked Sendable {
    private let destination: URL
    private let resumeFile: URL
    private let progress: @Sendable (Int64) -> Void
    private let result = AsyncThrowingStream<Void, Error>.makeStream()

    init(destination: URL, resumeFile: URL, progress: @escaping @Sendable (Int64) -> Void) {
        self.destination = destination
        self.resumeFile = resumeFile
        self.progress = progress
    }

    func run(_ url: URL, resuming data: Data?) async throws {
        let session = URLSession(configuration: .default, delegate: self, delegateQueue: nil)
        defer { session.invalidateAndCancel() }
        let task = data.map { session.downloadTask(withResumeData: $0) } ?? session.downloadTask(with: url)
        // Even after a cancellation, wait until the delegate is done with the file.
        let completion = Task { for try await _ in result.stream {} }
        try await withTaskCancellationHandler {
            task.resume()
            try await completion.value
        } onCancel: {
            task.cancel { _ in }
        }
        try Task.checkCancellation()
    }

    func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask, didWriteData bytesWritten: Int64,
                    totalBytesWritten: Int64, totalBytesExpectedToWrite: Int64) {
        progress(totalBytesWritten)
    }

    func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask, didFinishDownloadingTo location: URL) {
        do {
            guard let code = (downloadTask.response as? HTTPURLResponse)?.statusCode, code == 200 || code == 206 else { throw URLError(.badServerResponse) }
            try FileManager.default.moveItem(at: location, to: destination)
        } catch { result.continuation.finish(throwing: error) }
    }

    func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        if let data = (error as NSError?)?.userInfo[NSURLSessionDownloadTaskResumeData] as? Data { try? data.write(to: resumeFile) }
        result.continuation.finish(throwing: error)
    }
}
