import CoreML
import CryptoKit
import FluidAudio
import Foundation
import Observation
import UIKit
import os

// "Better hearing" listens to each finished sentence again: Cohere Transcribe 2.0 Nano
// (Apache-2.0), or AI4Bharat's IndicConformer (MIT) for Hindi, which Cohere doesn't know.
// Apple's recognizer still hears live and decides when a turn is over.

nonisolated enum BetterHearing {
    /// The second opinion, unless it's so much shorter or longer that it must have missed
    /// or made up something.
    static func pick(_ better: String?, over live: String, in language: LocalLanguage = LocalLanguage.all[0]) -> String {
        let better = better?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        let letters = { (text: String) in Double(text.count { $0.isLetter || $0.isNumber }) }
        // Apple writes Hindi in Latin letters, which takes about twice as many.
        let likely = language.code == "hi" ? 0.3...1.7 : 0.6...1.7
        guard letters(better) > 0, likely.contains(letters(better) / max(1, letters(live))) else { return live }
        return better
    }
}

/// Loaded for a conversation, kept for a while after it and then let go.
@available(iOS 26.0, macOS 26.0, *)
actor BetterHearingEngine {
    static let shared = BetterHearingEngine()

    private enum Model {
        case world(CoherePipeline.LoadedModels)
        case hindi(HindiHearing)
    }

    private let pipeline = CoherePipeline()
    private var model: (pack: HearingPack, model: Model)?
    private var release: Task<Void, Never>?

    func prepare(_ pack: HearingPack) async throws {
        release?.cancel()
        if model?.pack == pack { return }
        model = nil
        #if os(iOS)
        let free = os_proc_available_memory()
        guard free == 0 || free > pack.memory else {
            throw LiveSocketError.closed("There isn't enough free memory for better hearing. Close Scowld completely, open it and try again.")
        }
        #endif
        let folder = pack.directory
        switch pack {
        case .world:
            model = (pack, .world(try await CoherePipeline.loadModels(
                encoderDir: folder, decoderDir: folder, vocabDir: folder, model: .transcribe2Nano, wordTimestamps: false
            )))
        case .hindi:
            model = (pack, .hindi(try await HindiHearing(folder: folder)))
        }
    }

    /// `nil` until it's loaded, and when it can't make out any words.
    func transcribe(_ audio: [Float], language: LocalLanguage) async -> String? {
        guard let model, model.pack == HearingPack(language), !Task.isCancelled else { return nil }
        let text: String?
        switch model.model {
        case .world(let models):
            guard let language = CohereAsrConfig.Language(rawValue: language.code) else { return nil }
            text = try? await pipeline.transcribe(audio: audio, models: models, language: language, transcriptMode: .clean).text
        case .hindi(let hindi):
            text = try? hindi.transcribe(audio)
        }
        return text?.isEmpty == false ? text : nil
    }

    func releaseSoon() {
        release?.cancel()
        release = Task {
            try? await Task.sleep(for: .seconds(120))
            if !Task.isCancelled { model = nil }
        }
    }

    func releaseNow() {
        release?.cancel()
        model = nil
    }
}

/// IndicConformer's Hindi model: sound in, one piece of a word (or nothing) out for every 40 ms.
@available(iOS 26.0, macOS 26.0, *)
nonisolated final class HindiHearing {
    private static let bands = 80
    private static let frames = 2_000
    private static let blank = 256

    private let model: MLModel
    private let pieces: [Int: Substring]
    private let spectrogram = CohereMelSpectrogram(config: .init(nMels: bands))

    init(folder: URL) async throws {
        let configuration = MLModelConfiguration()
        configuration.computeUnits = .cpuAndNeuralEngine
        model = try await MLModel.load(contentsOf: folder.appending(path: "hindi.mlmodelc"), configuration: configuration)
        let lines = try String(contentsOf: folder.appending(path: "vocab.txt"), encoding: .utf8).split(separator: "\n")
        pieces = Dictionary(uniqueKeysWithValues: lines.compactMap { line in
            let parts = line.split(separator: " ")
            return parts.count == 2 ? Int(parts[1]).map { ($0, parts[0]) } : nil
        })
    }

    func transcribe(_ audio: [Float]) throws -> String {
        let sound = spectrogram.compute(audio: audio)
        let count = min(sound.validFrames, Self.frames)
        let input = try MLMultiArray(shape: [1, Self.bands as NSNumber, Self.frames as NSNumber], dataType: .float32)
        input.withUnsafeMutableBufferPointer(ofType: Float.self) { buffer, _ in
            buffer.update(repeating: 0)
            for band in 0..<Self.bands {
                for frame in 0..<count { buffer[band * Self.frames + frame] = sound.mel[band][frame] }
            }
        }
        let length = try MLMultiArray(shape: [1], dataType: .int32)
        length[0] = count as NSNumber
        let output = try model.prediction(from: MLDictionaryFeatureProvider(dictionary: ["mel": input, "length": length]))
        guard let tokens = output.featureValue(for: "tokens")?.multiArrayValue else { return "" }
        return Self.text((0..<min(tokens.count, (count + 3) / 4)).map { tokens[$0].intValue }, pieces: pieces)
    }

    /// The same piece twice in a row is one long sound, unless a blank is between them.
    static func text(_ tokens: [Int], pieces: [Int: Substring]) -> String {
        var last = blank
        var text = ""
        for token in tokens {
            if token != last, token != blank { text += pieces[token] ?? "" }
            last = token
        }
        return text.replacingOccurrences(of: "▁", with: " ").trimmingCharacters(in: .whitespaces)
    }
}

/// Downloads it when it's asked for, and loads it once so this device's version of it is
/// ready before the first conversation.
@MainActor @Observable final class BetterHearingSetup {
    static let world = BetterHearingSetup(.world)
    static let hindi = BetterHearingSetup(.hindi)
    static func of(_ pack: HearingPack) -> BetterHearingSetup { pack == .hindi ? hindi : world }

    private let pack: HearingPack
    private(set) var installed: Bool
    private(set) var isOn: Bool
    private(set) var fraction = 0.0
    private(set) var isPreparing = false
    private(set) var task: Task<Void, Never>?
    private(set) var error: String?

    private init(_ pack: HearingPack) {
        self.pack = pack
        installed = pack.installed
        isOn = pack.isOn
    }

    func turn(on: Bool) {
        UserDefaults.standard.set(on, forKey: pack.defaultsKey)
        isOn = pack.isOn
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    @discardableResult func start() -> Task<Void, Never>? {
        guard task == nil, !installed, #available(iOS 26.0, *) else { return task }
        let free = (try? URL.applicationSupportDirectory.resourceValues(forKeys: [.volumeAvailableCapacityForImportantUsageKey]).volumeAvailableCapacityForImportantUsage) ?? .max
        guard free > pack.bytes * 2 + 500_000_000 else {
            error = String.localizedStringWithFormat(String(localized: "Free up %@ first."), Int64(1_500_000_000).formatted(.byteCount(style: .file)))
            return nil
        }
        error = nil
        fraction = 0
        task = Task {
            do {
                try await pack.download { fraction in
                    Task { @MainActor in
                        if abs(fraction - self.fraction) >= 0.01 || fraction == 1 { self.fraction = fraction }
                    }
                }
                isPreparing = true
                try await BetterHearingEngine.shared.prepare(pack)
                await BetterHearingEngine.shared.releaseSoon()
                installed = true
                turn(on: true)
            } catch {
                if !Task.isCancelled { self.error = String(localized: "Download failed. Check your connection and storage.") }
                installed = pack.installed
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
        let folder = pack.directory
        Task {
            await BetterHearingEngine.shared.releaseNow()
            try? FileManager.default.removeItem(at: folder)
        }
    }
}

// MARK: - Files

/// The files of one model, pinned to one version and checked before they're used.
nonisolated enum HearingPack: Sendable {
    case world, hindi

    init(_ language: LocalLanguage) { self = language.code == "hi" ? .hindi : .world }

    typealias File = (path: String, bytes: Int64, hash: String)

    private static let worldFiles: [File] = [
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
    /// Converted from https://huggingface.co/ai4bharat/indicconformer_stt_hi_hybrid_ctc_rnnt_large
    private static let hindiFiles: [File] = [
        ("hindi.mlmodelc/analytics/coremldata.bin", 243, "4162080d07b58a6cdf33015174e49e0562b4575e766b3074e2ce25d18533563d"),
        ("hindi.mlmodelc/coremldata.bin", 390, "a39fc3bd74aae611c5a7307e8895869e5954f0dbe3b17716fb55989b08b73835"),
        ("hindi.mlmodelc/metadata.json", 2_663, "edd131769c5c0601021d835dbf43e42a8a7a5cb3813a1acebb6e238455b9672d"),
        ("hindi.mlmodelc/model.mil", 679_348, "ce23c7fbfcead577d25bb646b0d4ae106b1b0e70c4864dc81fd10902fe0a7159"),
        ("hindi.mlmodelc/weights/weight.bin", 124_389_698, "b6970c8351f2a4d64d89f59a0a661e2563497de3a5cb2dfd85f9516511cc2c8e"),
        ("vocab.txt", 2_700, "152e58dc9469feb8f74fb006245616ad7cd91b3f7a5ace72ec53f970db10c981"),
    ]

    var files: [File] { self == .hindi ? Self.hindiFiles : Self.worldFiles }
    var bytes: Int64 { files.reduce(0) { $0 + $1.bytes } }
    var directory: URL { .applicationSupportDirectory.appending(path: "LocalVoiceModels/\(self == .hindi ? "HearingHindi" : "Hearing")") }
    var defaultsKey: String { self == .hindi ? "local_better_hearing_hi" : "local_better_hearing" }
    var isOn: Bool { UserDefaults.standard.bool(forKey: defaultsKey) && installed }
    var installed: Bool { files.allSatisfy { isHere($0.path, $0.bytes) } }
    /// What has to be free to load it.
    var memory: Int { self == .hindi ? 400_000_000 : 700_000_000 }
    /// The longest turn it takes, a little under the model's own limit.
    var longestSeconds: Double { self == .hindi ? 19.5 : 34 }

    func remote(_ path: String) -> URL {
        switch self {
        case .world:
            URL(string: "https://huggingface.co/FluidInference/cohere-transcribe-2.0-nano-coreml/resolve/e7abe35295a4d6e7cea3d8c81655f7223f10b31f/q8/\(path)")!
        case .hindi:
            // A release holds no folders.
            URL(string: "https://github.com/apoorvdarshan/scowld/releases/download/hindi-hearing-1/\(path.replacingOccurrences(of: "/", with: "."))")!
        }
    }

    private func isHere(_ path: String, _ bytes: Int64) -> Bool {
        (try? URL(filePath: directory.appending(path: path).path).resourceValues(forKeys: [.fileSizeKey]).fileSize) == Int(bytes)
    }

    /// Files that are already there are kept, so a download that was cut off goes on.
    func download(progress: @escaping @Sendable (Double) -> Void) async throws {
        let manager = FileManager.default
        var folder = directory
        try manager.createDirectory(at: folder, withIntermediateDirectories: true)
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try folder.setResourceValues(values)
        let staged = folder.appending(path: "downloading")
        let resume = folder.appending(path: "resume")
        defer { for url in [staged, resume] { try? manager.removeItem(at: url) } }
        let bytes = bytes
        var done: Int64 = 0
        for file in files {
            try Task.checkCancellation()
            if !isHere(file.path, file.bytes) {
                try? manager.removeItem(at: staged)
                let before = done
                try await FileDownload(destination: staged, resumeFile: resume) {
                    progress(min(1, Double(before + $0) / Double(bytes)))
                }.run(remote(file.path), resuming: nil)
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
