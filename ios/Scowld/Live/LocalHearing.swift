import CryptoKit
import FluidAudio
import Foundation
import Observation
import UIKit
import os

// "Better hearing": Cohere Transcribe 2.0 Nano (Apache-2.0) listens to each finished
// sentence again. Apple's recognizer still hears live and decides when a turn is over.

nonisolated enum BetterHearing {
    static let defaultsKey = "local_better_hearing"

    /// It doesn't know Hindi.
    static func supports(_ language: LocalLanguage) -> Bool { CohereAsrConfig.Language(rawValue: language.code) != nil }

    static var isOn: Bool { UserDefaults.standard.bool(forKey: defaultsKey) && BetterHearingFiles.installed }

    /// The second opinion, unless it's so much shorter or longer that it must have missed
    /// or made up something.
    static func pick(_ better: String?, over live: String) -> String {
        let better = better?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        let letters = { (text: String) in Double(text.count { $0.isLetter || $0.isNumber }) }
        guard letters(better) > 0, (0.6...1.7).contains(letters(better) / max(1, letters(live))) else { return live }
        return better
    }
}

/// Loaded for a conversation, kept for a while after it and then let go.
@available(iOS 26.0, macOS 26.0, *)
actor BetterHearingEngine {
    static let shared = BetterHearingEngine()
    /// The model takes 35 seconds at most.
    static let longestSeconds = 34.0

    private let pipeline = CoherePipeline()
    private var models: CoherePipeline.LoadedModels?
    private var loading: Task<CoherePipeline.LoadedModels, Error>?
    private var release: Task<Void, Never>?

    func prepare() async throws {
        release?.cancel()
        if models != nil { return }
        if let loading { return models = try await loading.value }
        #if os(iOS)
        let free = os_proc_available_memory()
        guard free == 0 || free > 700_000_000 else {
            throw LiveSocketError.closed("There isn't enough free memory for better hearing. Close Scowld completely, open it and try again.")
        }
        #endif
        let task = Task {
            let folder = BetterHearingFiles.directory
            return try await CoherePipeline.loadModels(
                encoderDir: folder, decoderDir: folder, vocabDir: folder, model: .transcribe2Nano, wordTimestamps: false
            )
        }
        loading = task
        defer { loading = nil }
        models = try await task.value
    }

    /// `nil` until it's loaded, and when it can't make out any words.
    func transcribe(_ audio: [Float], language: LocalLanguage) async -> String? {
        guard let models, !Task.isCancelled, let language = CohereAsrConfig.Language(rawValue: language.code) else { return nil }
        let text = try? await pipeline.transcribe(audio: audio, models: models, language: language, transcriptMode: .clean).text
        return text?.isEmpty == false ? text : nil
    }

    func releaseSoon() {
        release?.cancel()
        release = Task {
            try? await Task.sleep(for: .seconds(120))
            if !Task.isCancelled { models = nil }
        }
    }

    func releaseNow() {
        release?.cancel()
        models = nil
    }
}

/// Downloads it when it's asked for, and loads it once so this device's version of it is
/// ready before the first conversation.
@MainActor @Observable final class BetterHearingSetup {
    static let shared = BetterHearingSetup()

    private(set) var installed = BetterHearingFiles.installed
    private(set) var isOn = BetterHearing.isOn
    private(set) var fraction = 0.0
    private(set) var isPreparing = false
    private(set) var task: Task<Void, Never>?
    private(set) var error: String?

    func turn(on: Bool) {
        UserDefaults.standard.set(on, forKey: BetterHearing.defaultsKey)
        isOn = BetterHearing.isOn
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    @discardableResult func start() -> Task<Void, Never>? {
        guard task == nil, !installed, #available(iOS 26.0, *) else { return task }
        let free = (try? URL.applicationSupportDirectory.resourceValues(forKeys: [.volumeAvailableCapacityForImportantUsageKey]).volumeAvailableCapacityForImportantUsage) ?? .max
        guard free > BetterHearingFiles.bytes * 2 + 500_000_000 else {
            error = "Free up about 1.5 GB of storage first."
            return nil
        }
        error = nil
        fraction = 0
        task = Task {
            do {
                try await BetterHearingFiles.download { fraction in
                    Task { @MainActor in
                        if abs(fraction - self.fraction) >= 0.01 || fraction == 1 { self.fraction = fraction }
                    }
                }
                isPreparing = true
                try await BetterHearingEngine.shared.prepare()
                await BetterHearingEngine.shared.releaseSoon()
                installed = true
                turn(on: true)
            } catch {
                if !Task.isCancelled { self.error = error.localizedDescription }
                installed = BetterHearingFiles.installed
            }
            isPreparing = false
            task = nil
        }
        return task
    }

    func cancel() { task?.cancel() }

    func remove() {
        guard task == nil, #available(iOS 26.0, *) else { return }
        installed = false
        turn(on: false)
        Task {
            await BetterHearingEngine.shared.releaseNow()
            try? FileManager.default.removeItem(at: BetterHearingFiles.directory)
        }
    }
}

// MARK: - Files

/// The model's files, pinned to one version and checked before they're used.
nonisolated enum BetterHearingFiles {
    static let directory = URL.applicationSupportDirectory.appending(path: "LocalVoiceModels/Hearing")
    private static let remote = URL(string: "https://huggingface.co/FluidInference/cohere-transcribe-2.0-nano-coreml/resolve/e7abe35295a4d6e7cea3d8c81655f7223f10b31f/q8")!
    static let files: [(path: String, bytes: Int64, hash: String)] = [
        ("cohere_cross_kv.mlmodelc/analytics/coremldata.bin", 243, "d0a57fa09e967b8dc6cf4c7eee3f18573851e5fad59f88ec8d9342c87e544393"),
        ("cohere_cross_kv.mlmodelc/coremldata.bin", 708, "31d91870cebca71a254aaac74d610a9bfb5255a69e35314b0c4acaf1979fdf56"),
        ("cohere_cross_kv.mlmodelc/metadata.json", 4_245, "1a6b24a3e0a9061e104950c7cb67f4aba648f8318973b8477b7ed9abc6392bff"),
        ("cohere_cross_kv.mlmodelc/model.mil", 22_127, "3da561cffc85ae35d080fd3183a937de2d68f98b15a1b5904d47cc5bb928ed9f"),
        ("cohere_cross_kv.mlmodelc/weights/weight.bin", 16_781_184, "9bb78b81803bcbf2e4d194dfebf2e84a96359fc56d94404bab3a80b661d328d7"),
        ("cohere_decoder_cache_external_v5_int8.mlmodelc/analytics/coremldata.bin", 243, "d2db31cba9f1bce69328b494634b0e600c0d3edd6839821d4a143357711fafd3"),
        ("cohere_decoder_cache_external_v5_int8.mlmodelc/coremldata.bin", 1_351, "a9135d4ea66cc3b0458b91426fd82e574e973ce25ffeb974c14db90043fe8725"),
        ("cohere_decoder_cache_external_v5_int8.mlmodelc/metadata.json", 11_006, "2b476dae224f26b5ce2b997e81d6426283435165667e347132ac453c19870395"),
        ("cohere_decoder_cache_external_v5_int8.mlmodelc/model.mil", 186_523, "96d840cbd1117078d602cf2b6015b641f9369322c4acd78f0f2d3f693aed0f86"),
        ("cohere_decoder_cache_external_v5_int8.mlmodelc/weights/weight.bin", 75_859_328, "1151b9245a6a68e1fd2479805e6032943ba20e9903d53ec54442602010cf728b"),
        ("cohere_encoder_v3.mlmodelc/analytics/coremldata.bin", 243, "c467108ec9242bedfdc18019cd433fd7af1aeaeee579b1ca7282f7cb78cc0287"),
        ("cohere_encoder_v3.mlmodelc/coremldata.bin", 758, "a8a91233101c67e7cf5b20651960075b78cb84ddfefe5ddcbf2ff364c1505192"),
        ("cohere_encoder_v3.mlmodelc/metadata.json", 3_600, "35483b73da322692e7900ed793e8aa8430a89da6bc436f021fee4d32a2e4a5ab"),
        ("cohere_encoder_v3.mlmodelc/model.mil", 1_276_775, "f3e39a468d1056b3aaab655dc1d4a56fc51052c50f5ca75c647e4e72e7b1461a"),
        ("cohere_encoder_v3.mlmodelc/weights/weight.bin", 359_977_728, "6c7432dab450c7ada136c3b7efaceaac68cbddfba32c0cf664b07e79c8229475"),
        ("vocab.json", 322_131, "43439bf10b6818ed8df748a119abd0c8bd8d4d783baf5fa470d3a16903311076"),
    ]
    static let bytes = files.reduce(0) { $0 + $1.bytes }

    static var installed: Bool { files.allSatisfy { isHere($0.path, $0.bytes) } }

    private static func isHere(_ path: String, _ bytes: Int64) -> Bool {
        (try? URL(filePath: directory.appending(path: path).path).resourceValues(forKeys: [.fileSizeKey]).fileSize) == Int(bytes)
    }

    /// Files that are already there are kept, so a download that was cut off goes on.
    static func download(progress: @escaping @Sendable (Double) -> Void) async throws {
        let manager = FileManager.default
        var folder = directory
        try manager.createDirectory(at: folder, withIntermediateDirectories: true)
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try folder.setResourceValues(values)
        let staged = folder.appending(path: "downloading")
        let resume = folder.appending(path: "resume")
        defer { for url in [staged, resume] { try? manager.removeItem(at: url) } }
        var done: Int64 = 0
        for file in files {
            try Task.checkCancellation()
            if !isHere(file.path, file.bytes) {
                try? manager.removeItem(at: staged)
                let before = done
                try await FileDownload(destination: staged, resumeFile: resume) {
                    progress(min(1, Double(before + $0) / Double(bytes)))
                }.run(remote.appending(path: file.path), resuming: nil)
                guard try FileDigest.sha256(of: staged) == file.hash else { throw URLError(.cannotDecodeContentData) }
                let target = folder.appending(path: file.path)
                try manager.createDirectory(at: target.deletingLastPathComponent(), withIntermediateDirectories: true)
                try? manager.removeItem(at: target)
                try manager.moveItem(at: staged, to: target)
            }
            done += file.bytes
        }
        progress(1)
    }
}
