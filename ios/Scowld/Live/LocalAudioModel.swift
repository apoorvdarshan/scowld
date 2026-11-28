import CryptoKit
import Foundation
import Observation

/// Both files must pass verification before the directory becomes visible to inference.
nonisolated enum LFMFiles {
    struct Asset: Sendable {
        let name: String
        let bytes: Int64
        let hash: String
    }
    static let assets = [
        Asset(name: "LFM3-Audio-2B-Q4_K_M.gguf", bytes: 1_099_626_016, hash: "9a773289bd321ed879cd3a76545f6aca506e403851a45fb315420aee45625be2"),
        Asset(name: "mmproj-LFM3-Audio-2B-Q4_K_M.gguf", bytes: 172_418_048, hash: "1a3a895160aad17c1f52117a6ee4cea8e68988651ea5a33c5b990539e8eae81d"),
    ]
    static let totalBytes = assets.reduce(Int64(0)) { $0 + $1.bytes }
    static let parent = URL.applicationSupportDirectory.appending(path: "LocalVoiceModels")
    static let directory = parent.appending(path: "LFM3-Audio-2B-Q4KM")
    static var installed: Bool {
        assets.allSatisfy { asset in
            (try? directory.appending(path: asset.name).resourceValues(forKeys: [.fileSizeKey]).fileSize) == Int(asset.bytes)
        }
    }
    static func download(progress: Progress) async throws {
        let fm = FileManager.default
        var parent = Self.parent
        try fm.createDirectory(at: parent, withIntermediateDirectories: true)
        var values = URLResourceValues(); values.isExcludedFromBackup = true
        try parent.setResourceValues(values)
        let stage = parent.appending(path: "lfm3-installing")
        if fm.fileExists(atPath: stage.path) { try fm.removeItem(at: stage) }
        try fm.createDirectory(at: stage, withIntermediateDirectories: false)
        defer { if fm.fileExists(atPath: stage.path) { try? fm.removeItem(at: stage) } }
        var offset: Int64 = 0
        for asset in assets {
            let remote = URL(string: "https://huggingface.co/LiquidAI/LFM3-Audio-2B-GGUF/resolve/39670cb5c42e9c4bfe046519ba7ffbe47f9552ad/\(asset.name)")!
            let staged = stage.appending(path: asset.name)
            let reporter = FileDownloadProgress(progress: progress, offset: offset, size: asset.bytes, destination: staged)
            try await reporter.download(remote)
            offset += asset.bytes
            progress.completedUnitCount = offset
            let handle = try FileHandle(forReadingFrom: staged)
            defer { try? handle.close() }
            var digest = SHA256()
            while let data = try handle.read(upToCount: 1 << 20), !data.isEmpty {
                try Task.checkCancellation()
                digest.update(data: data)
            }
            guard digest.finalize().map({ String(format: "%02x", $0) }).joined() == asset.hash else { throw URLError(.cannotDecodeContentData) }
        }
        try Task.checkCancellation()
        if fm.fileExists(atPath: directory.path) { try fm.removeItem(at: directory) }
        try fm.moveItem(at: stage, to: directory)
    }
}

/// The expected total is pinned alongside the hashes, so redirects or missing
/// Content-Length headers do not reset the percentage between files.
nonisolated private final class FileDownloadProgress: NSObject, URLSessionDownloadDelegate, @unchecked Sendable {
    let progress: Progress
    let offset: Int64
    let size: Int64

    let destination: URL
    private let result = AsyncThrowingStream<Void, Error>.makeStream()

    init(progress: Progress, offset: Int64, size: Int64, destination: URL) {
        self.destination = destination
        self.progress = progress
        self.offset = offset
        self.size = size
    }

    func download(_ url: URL) async throws {
        let session = URLSession(configuration: .default, delegate: self, delegateQueue: nil)
        defer { session.invalidateAndCancel() }
        let task = session.downloadTask(with: url)
        // Wait for the delegate to finish touching the staging directory even on
        // cancellation, before a retry can reuse that directory.
        let completion = Task { for try await _ in result.stream {} }
        try await withTaskCancellationHandler {
            task.resume()
            try await completion.value
        } onCancel: {
            task.cancel()
        }
        try Task.checkCancellation()
    }

    func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask, didWriteData bytesWritten: Int64,
                    totalBytesWritten: Int64, totalBytesExpectedToWrite: Int64) {
        progress.completedUnitCount = offset + min(totalBytesWritten, size)
    }

    func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask, didFinishDownloadingTo location: URL) {
        do {
            guard (downloadTask.response as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.badServerResponse) }
            try FileManager.default.moveItem(at: location, to: destination)
        } catch { result.continuation.finish(throwing: error) }
    }

    func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        result.continuation.finish(throwing: error)
    }
}

@MainActor @Observable final class LFMDownload {
    static let shared = LFMDownload()
    private(set) var progress = Progress(totalUnitCount: LFMFiles.totalBytes)
    private(set) var installed = LFMFiles.installed
    private(set) var task: Task<Void, Never>?
    var error: String?
    func start() {
        guard task == nil, !installed else { return }
        error = nil
        progress = Progress(totalUnitCount: LFMFiles.totalBytes)
        task = Task {
            defer { task = nil; installed = LFMFiles.installed }
            do { try await LFMFiles.download(progress: progress) }
            catch { if !Task.isCancelled { self.error = error.localizedDescription } }
        }
    }
    func remove() {
        guard task == nil else { return }
        do {
            try FileManager.default.removeItem(at: LFMFiles.directory)
            installed = false
            error = nil
        } catch { self.error = error.localizedDescription }
    }
}
