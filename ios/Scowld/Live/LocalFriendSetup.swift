import FluidAudio
import Foundation
import FoundationModels
import Observation
import Speech
import UIKit

/// Fetches the voice (about 175 MB) and Apple's English speech files, then loads everything
/// once, so the first conversation doesn't wait for it.
@MainActor @Observable final class LocalFriendSetup {
    static let shared = LocalFriendSetup()
    nonisolated static let readyKey = "local_friend_ready"

    nonisolated static var supported: Bool {
        if ScowldTestEnvironment.actsAsPremiumDevice { return true }
        guard #available(iOS 26.0, *), SpeechTranscriber.isAvailable else { return false }
        return SystemLanguageModel.default.availability != .unavailable(.deviceNotEligible)
    }

    /// Frees the 1.27 GB of LFM3, the on-device model up to 2.2.0.
    nonisolated static func removeEarlierModel() {
        for name in ["LFM3-Audio-2B-Q4KM", "lfm3-installing"] {
            try? FileManager.default.removeItem(at: .applicationSupportDirectory.appending(path: "LocalVoiceModels/\(name)"))
        }
    }

    private(set) var ready = UserDefaults.standard.bool(forKey: readyKey)
    private(set) var isWorking = false
    private(set) var fraction = 0.0
    private(set) var error: String?

    @discardableResult func start() -> Task<Void, Never>? {
        guard !isWorking, !ready, #available(iOS 26.0, *) else { return nil }
        isWorking = true
        fraction = 0
        error = nil
        return Task {
            do {
                try Self.checkModel()
                let transcriber = SpeechTranscriber(
                    locale: await LocalLanguage.all[0].locale(), transcriptionOptions: [],
                    reportingOptions: [.volatileResults, .fastResults], attributeOptions: []
                )
                try await LocalLanguage.all[0].installRecognizer(transcriber)
                _ = try await LocalFriendVoice.shared.ready { fraction in
                    Task { @MainActor in self.fraction = fraction }
                }
                UserDefaults.standard.set(true, forKey: Self.readyKey)
                ready = true
                LocalFriendTiming.note("ready with \(Self.modelName)")
            } catch {
                self.error = error.localizedDescription
            }
            isWorking = false
        }
    }

    func remove() {
        guard !isWorking, #available(iOS 26.0, *) else { return }
        UserDefaults.standard.set(false, forKey: Self.readyKey)
        ready = false
        Task {
            await LocalFriendVoice.shared.forget()
            try? FileManager.default.removeItem(at: LocalFriendVoice.directory)
        }
    }

    @available(iOS 26.0, *)
    private static func checkModel() throws {
        switch SystemLanguageModel.default.availability {
        case .available: return
        case .unavailable(.appleIntelligenceNotEnabled):
            throw LiveSocketError.closed("Turn on Apple Intelligence in iPhone Settings, then try again.")
        case .unavailable(.modelNotReady):
            throw LiveSocketError.closed("Your iPhone is still getting Apple Intelligence ready. Try again in a while.")
        case .unavailable:
            throw LiveSocketError.closed("Scowld Premium needs a device with Apple Intelligence.")
        }
    }

    @available(iOS 26.0, *)
    private static var modelName: String {
        if #available(iOS 27.0, *) { return String(describing: SystemLanguageModel.default.variant) }
        return "Apple's model"
    }
}

/// Downloads Gemma when it's asked for, and loads it once so the graphics chip's version
/// of it is ready before the first conversation.
@MainActor @Observable final class GemmaSetup {
    static let shared = GemmaSetup()

    private(set) var installed = GemmaFile.installed
    private(set) var fraction = 0.0
    private(set) var isPreparing = false
    private(set) var task: Task<Void, Never>?
    private(set) var error: String?
    private(set) var selected = LocalBrain.selected

    /// What's used can change with the language too.
    func refresh() { selected = LocalBrain.selected }

    func select(_ brain: LocalBrain) {
        UserDefaults.standard.set(brain.rawValue, forKey: LocalBrain.defaultsKey)
        selected = LocalBrain.selected
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    @discardableResult func start() -> Task<Void, Never>? {
        guard task == nil, !installed, #available(iOS 26.0, *) else { return task }
        let free = (try? URL.applicationSupportDirectory.resourceValues(forKeys: [.volumeAvailableCapacityForImportantUsageKey]).volumeAvailableCapacityForImportantUsage) ?? .max
        guard free > GemmaFile.bytes + 2_000_000_000 else {
            error = "Free up about 5 GB of storage first."
            return nil
        }
        error = nil
        fraction = 0
        UIApplication.shared.isIdleTimerDisabled = true
        task = Task {
            do {
                try await GemmaFile.download { fraction in
                    Task { @MainActor in
                        // Once per percent, so Settings isn't redrawn thousands of times.
                        if abs(fraction - self.fraction) >= 0.01 || fraction == 1 { self.fraction = fraction }
                    }
                }
                isPreparing = true
                _ = try await GemmaEngine.shared.ready()
                await GemmaEngine.shared.releaseSoon()
                installed = true
                select(.gemma)
            } catch {
                if !Task.isCancelled { self.error = error.localizedDescription }
                installed = false
            }
            isPreparing = false
            UIApplication.shared.isIdleTimerDisabled = false
            task = nil
        }
        return task
    }

    func cancel() { task?.cancel() }

    func remove() {
        guard task == nil, #available(iOS 26.0, *) else { return }
        select(.apple)
        installed = false
        Task {
            await GemmaEngine.shared.releaseNow()
            try? FileManager.default.removeItem(at: GemmaFile.directory)
        }
    }
}

/// The other languages: one voice file for all of them, plus Apple's speech files for each.
@MainActor @Observable final class LocalLanguageSetup {
    static let shared = LocalLanguageSetup()

    private(set) var chosen = LocalLanguage.chosen
    private(set) var hasVoice = LocalLanguage.chosen.hasVoice
    /// Any language besides English; they share one voice file.
    private(set) var isInstalled = LocalLanguage.all.contains { !$0.isEnglish && $0.hasVoice }
    private(set) var isWorking = false
    private(set) var fraction = 0.0
    private(set) var error: String?

    func choose(_ language: LocalLanguage) {
        guard !isWorking else { return }
        UserDefaults.standard.set(language.code, forKey: LocalLanguage.defaultsKey)
        error = nil
        update()
    }

    private func update() {
        chosen = LocalLanguage.chosen
        hasVoice = chosen.hasVoice
        isInstalled = LocalLanguage.all.contains { !$0.isEnglish && $0.hasVoice }
        GemmaSetup.shared.refresh()
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    @discardableResult func start() -> Task<Void, Never>? {
        let language = chosen
        guard !isWorking, !language.hasVoice, #available(iOS 26.0, *) else { return nil }
        isWorking = true
        fraction = 0
        error = nil
        UIApplication.shared.isIdleTimerDisabled = true
        return Task {
            do {
                let transcriber = SpeechTranscriber(
                    locale: await language.locale(), transcriptionOptions: [],
                    reportingOptions: [.volatileResults, .fastResults], attributeOptions: []
                )
                try await language.installRecognizer(transcriber)
                let manager = try await WorldVoice.shared.ready { fraction in
                    Task { @MainActor in self.fraction = fraction }
                }
                for voice in LocalFriendCast.worldVoices { _ = try await WorldVoice.shared.style(voice.id) }
                // The first sentence prepares the voice for this phone's chip.
                _ = try await manager.synthesize(text: language.sayAgain, language: language.code, style: WorldVoice.shared.style("F1"))
                UserDefaults.standard.set(true, forKey: language.readyKey)
            } catch {
                self.error = error.localizedDescription
            }
            UIApplication.shared.isIdleTimerDisabled = false
            isWorking = false
            update()
        }
    }

    func remove() {
        guard !isWorking, #available(iOS 26.0, *) else { return }
        for language in LocalLanguage.all { UserDefaults.standard.removeObject(forKey: language.readyKey) }
        UserDefaults.standard.set("en", forKey: LocalLanguage.defaultsKey)
        update()
        Task {
            await WorldVoice.shared.forget()
            try? FileManager.default.removeItem(at: WorldVoice.directory)
        }
    }
}

/// Everything Premium downloads, as one thing: her voice, the chosen language and, when
/// it's wanted, the smarter replies.
@MainActor @Observable final class PremiumSetup {
    static let shared = PremiumSetup()

    enum Part: CaseIterable {
        case voice, language, smarter, hearing, hindiHearing

        static func hearing(in language: LocalLanguage) -> Part { HearingPack(language) == .hindi ? .hindiHearing : .hearing }

        var megabytes: Double {
            switch self {
            case .voice: 175
            case .language: 211
            case .smarter: 2_482
            case .hearing: 455
            case .hindiHearing: 125
            }
        }
    }

    private(set) var parts: [Part] = []
    private(set) var current: Part?
    private(set) var error: String?
    private var task: Task<Void, Never>?

    var isWorking: Bool { current != nil }
    /// She can talk once the first part is there; the rest makes her better.
    var isReady: Bool { LocalFriendSetup.shared.ready }
    static var canBeSmarter: Bool { LocalBrain.offered.contains(.gemma) }

    /// What's still missing.
    func missing(smarter: Bool, hearing: Bool = false) -> [Part] {
        let language = LocalLanguageSetup.shared
        return Part.allCases.filter {
            switch $0 {
            case .voice: !LocalFriendSetup.shared.ready
            case .language: !language.hasVoice
            case .smarter: Self.canBeSmarter && (smarter || language.chosen.needsGemma) && !GemmaSetup.shared.installed
            case .hearing, .hindiHearing:
                hearing && $0 == .hearing(in: language.chosen) && !BetterHearingSetup.of(HearingPack(language.chosen)).installed
            }
        }
    }

    static func size(_ parts: [Part]) -> String {
        Int64(parts.reduce(0) { $0 + $1.megabytes } * 1_000_000).formatted(.byteCount(style: .file))
    }

    var fraction: Double {
        guard let current, let index = parts.firstIndex(of: current) else { return isReady ? 1 : 0 }
        let done = parts[..<index].reduce(0) { $0 + $1.megabytes }
        return min(1, (done + current.megabytes * partFraction) / parts.reduce(0) { $0 + $1.megabytes })
    }

    /// The download of this part is over and the device is preparing it.
    var isFinishing: Bool { current != nil && partFraction > 0.99 }

    private var partFraction: Double {
        switch current {
        case .voice: LocalFriendSetup.shared.fraction
        case .language: LocalLanguageSetup.shared.fraction
        case .smarter: GemmaSetup.shared.fraction
        case .hearing: BetterHearingSetup.world.fraction
        case .hindiHearing: BetterHearingSetup.hindi.fraction
        case nil: 0
        }
    }

    func start(smarter: Bool = false, hearing: Bool = false) {
        guard task == nil else { return }
        parts = missing(smarter: smarter, hearing: hearing)
        error = nil
        guard let first = parts.first else { return }
        current = first
        task = Task {
            for part in parts {
                current = part
                UIApplication.shared.isIdleTimerDisabled = true
                switch part {
                case .voice:
                    await LocalFriendSetup.shared.start()?.value
                    error = LocalFriendSetup.shared.error
                case .language:
                    await LocalLanguageSetup.shared.start()?.value
                    error = LocalLanguageSetup.shared.error
                case .smarter:
                    await GemmaSetup.shared.start()?.value
                    error = GemmaSetup.shared.error
                case .hearing, .hindiHearing:
                    let hearing = part == .hindiHearing ? BetterHearingSetup.hindi : .world
                    await hearing.start()?.value
                    error = hearing.error
                }
                if error != nil || Task.isCancelled || missing(smarter: smarter, hearing: hearing).contains(part) { break }
            }
            UIApplication.shared.isIdleTimerDisabled = false
            current = nil
            task = nil
            NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
        }
    }

    /// Only the big downloads can be stopped; the others are over quickly.
    var canCancel: Bool {
        (current == .smarter && !GemmaSetup.shared.isPreparing) || (current == .hearing && !BetterHearingSetup.world.isPreparing)
            || (current == .hindiHearing && !BetterHearingSetup.hindi.isPreparing)
    }
    func cancel() {
        GemmaSetup.shared.cancel()
        BetterHearingSetup.world.cancel()
        BetterHearingSetup.hindi.cancel()
    }

    /// What's on this device now, each part with its own way out.
    var installed: [Part] {
        Part.allCases.filter {
            switch $0 {
            case .voice: LocalFriendSetup.shared.ready
            case .language: LocalLanguageSetup.shared.isInstalled
            case .smarter: GemmaSetup.shared.installed
            case .hearing: BetterHearingSetup.world.installed
            case .hindiHearing: BetterHearingSetup.hindi.installed
            }
        }
    }

    func remove(_ part: Part) {
        guard task == nil else { return }
        switch part {
        case .voice: return remove()
        case .language: LocalLanguageSetup.shared.remove()
        case .smarter: GemmaSetup.shared.remove()
        case .hearing: BetterHearingSetup.world.remove()
        case .hindiHearing: BetterHearingSetup.hindi.remove()
        }
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    func remove() {
        guard task == nil else { return }
        GemmaSetup.shared.remove()
        BetterHearingSetup.world.remove()
        BetterHearingSetup.hindi.remove()
        LocalLanguageSetup.shared.remove()
        LocalFriendSetup.shared.remove()
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    /// Starts with the phone's language when she can speak it.
    func suggestLanguage() {
        guard !isReady, !isWorking, UserDefaults.standard.string(forKey: LocalLanguage.defaultsKey) == nil,
              let code = Locale.preferredLanguages.first.flatMap({ Locale(identifier: $0).language.languageCode?.identifier }),
              let language = LocalLanguage.offered.first(where: { $0.code == code }) else { return }
        LocalLanguageSetup.shared.choose(language)
    }
}

// MARK: - Voices and prompt

/// The voices worth comparing. Each character starts with the one that fits best.
nonisolated enum LocalFriendCast {
    static let voiceKey = "local_friend_voice"
    static let voices: [(id: String, name: String)] = [
        ("en_us_Everly", "Everly · soft"), ("en_us_Juniper", "Juniper · cheerful"), ("en_us_Zoey", "Zoey · playful"),
        ("en_us_Harper", "Harper · confident"), ("en_gb_Imogen", "Imogen · warm, British"), ("en_gb_Freya", "Freya · bubbly, British"),
    ]

    /// Supertonic's women, for every language but English.
    static let worldVoices: [(id: String, name: String)] = (1...5).map { ("F\($0)", "Voice \($0)") }

    static func voices(in language: LocalLanguage) -> [(id: String, name: String)] {
        language.isEnglish ? voices : worldVoices
    }

    static func key(for characterID: String, in language: LocalLanguage) -> String {
        "\(voiceKey)_\(characterID)\(language.isEnglish ? "" : "_world")"
    }

    static func voice(for characterID: String, in language: LocalLanguage = .active) -> String {
        guard language.isEnglish else {
            let saved = UserDefaults.standard.string(forKey: key(for: characterID, in: language)) ?? ""
            return worldVoices.contains { $0.id == saved } ? saved : characterID == "ciel" ? "F2" : "F1"
        }
        let saved = UserDefaults.standard.string(forKey: "\(voiceKey)_\(characterID)") ?? ""
        return voices.contains { $0.id == saved } ? saved : characterID == "ciel" ? "en_us_Zoey" : "en_us_Everly"
    }
}

/// A small model does better with a few plain instructions than with the full prompt the
/// providers get: with that one it wouldn't even tell a story.
enum LocalFriendPrompt {
    static func build(
        conversationContext: [String],
        character: CharacterPack = .selected,
        name: String = CharacterPack.resolveCharacterName()
    ) -> String {
        let custom = SystemPromptTemplate.customPrompt
        let person = !custom.isEmpty ? custom : character.id == "ciel"
            ? "an adult woman, confident, cheeky and playful. You tease like an old friend, make quick jokes and are never mean. You say what you think and love a silly debate. When something really matters, you drop the jokes and listen. You like spicy food, arcade games, loud music and winning."
            : "an adult woman, gentle, a little shy and very warm. You're curious about the user's life, you have your own opinions and small stories, and you get flustered by compliments. You like rainy evenings, strawberry milk, old songs and the sea."

        var prompt = """
        You are \(name), the user's close friend. You are talking on the phone, so everything you write is spoken aloud.

        Who you are: \(person)

        How you talk:
        - Like a real friend on the phone: relaxed, simple words, contractions. Say one or two short sentences, under 35 words, then stop and let them talk.
        - React to the exact thing the user just said, using their details. Give your own opinion or a joke. Ask at most one question, and not every time.
        - When the user asks for something, do it right away: tell the story, give the advice, pick a side. Only a story may be longer, about eight sentences.
        - When the user is sad, name what hurt and stay with them. Never agree that they don't matter.
        - Work out sums carefully before you say the answer. If you aren't sure of a fact, say so.
        - Plain speech only. No lists, emoji, asterisks or "...".

        Today is \(DateFormatter.localizedString(from: Date(), dateStyle: .full, timeStyle: .short)). \(LocalLanguage.active.instruction)
        """
        if !conversationContext.isEmpty {
            prompt += "\n\nWhat you two said earlier:\n" + conversationContext.suffix(8).map { String($0.prefix(300)) }.joined(separator: "\n")
        }
        return prompt
    }
}
