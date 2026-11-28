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
    static let parent = URL.applicationSupportDirectory.appending(path: "LocalVoiceModels")
    static let directory = parent.appending(path: "LFM3-Audio-2B-Q4KM")
    static var installed: Bool {
        assets.allSatisfy { asset in
            (try? directory.appending(path: asset.name).resourceValues(forKeys: [.fileSizeKey]).fileSize) == Int(asset.bytes)
        }
    }
    static func download() async throws {
        let fm = FileManager.default
        var parent = Self.parent
        try fm.createDirectory(at: parent, withIntermediateDirectories: true)
        var values = URLResourceValues(); values.isExcludedFromBackup = true
        try parent.setResourceValues(values)
        let stage = parent.appending(path: "lfm3-installing")
        if fm.fileExists(atPath: stage.path) { try fm.removeItem(at: stage) }
        try fm.createDirectory(at: stage, withIntermediateDirectories: false)
        defer { if fm.fileExists(atPath: stage.path) { try? fm.removeItem(at: stage) } }
        for asset in assets {
            let remote = URL(string: "https://huggingface.co/LiquidAI/LFM3-Audio-2B-GGUF/resolve/39670cb5c42e9c4bfe046519ba7ffbe47f9552ad/\(asset.name)")!
            let (file, response) = try await URLSession.shared.download(from: remote)
            guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.badServerResponse) }
            let staged = stage.appending(path: asset.name)
            try fm.moveItem(at: file, to: staged)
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

@MainActor @Observable final class LFMDownload {
    static let shared = LFMDownload()
    private(set) var installed = LFMFiles.installed
    private(set) var task: Task<Void, Never>?
    var error: String?
    func start() {
        guard task == nil, !installed else { return }
        error = nil
        task = Task {
            defer { task = nil; installed = LFMFiles.installed }
            do { try await LFMFiles.download() }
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
