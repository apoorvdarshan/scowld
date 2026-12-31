import Foundation
import FoundationModels
import Observation
import Speech

/// What answers in On Device mode while Scowld Local is being tried out.
nonisolated enum LocalEngine: String, CaseIterable, Sendable {
    case friend
    case lfm

    static let defaultsKey = "local_engine"

    static var supported: Bool {
        guard #available(iOS 26.0, *) else { return false }
        return SpeechTranscriber.isAvailable
    }

    static var selected: LocalEngine {
        guard supported else { return .lfm }
        return UserDefaults.standard.string(forKey: defaultsKey).flatMap(LocalEngine.init) ?? .friend
    }

    var name: String { self == .friend ? "Scowld Local" : "LFM3" }

    var installed: Bool {
        self == .lfm ? LFMFiles.installed : UserDefaults.standard.bool(forKey: LocalFriendSetup.readyKey)
    }
}

/// Fetches the voice (about 175 MB) and Apple's English speech files, then loads everything
/// once, so the first conversation doesn't wait for it.
@MainActor @Observable final class LocalFriendSetup {
    static let shared = LocalFriendSetup()
    nonisolated static let readyKey = "local_friend_ready"

    private(set) var ready = UserDefaults.standard.bool(forKey: readyKey)
    private(set) var isWorking = false
    private(set) var fraction = 0.0
    private(set) var error: String?

    func start() {
        guard !isWorking, !ready, #available(iOS 26.0, *) else { return }
        isWorking = true
        fraction = 0
        error = nil
        Task {
            do {
                try Self.checkModel()
                let transcriber = SpeechTranscriber(
                    locale: await LocalFriend.locale(), transcriptionOptions: [],
                    reportingOptions: [.volatileResults, .fastResults], attributeOptions: []
                )
                if let assets = try await AssetInventory.assetInstallationRequest(supporting: [transcriber]) {
                    try await assets.downloadAndInstall()
                }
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
            throw LiveSocketError.closed("Turn on Apple Intelligence in iPhone Settings first.")
        case .unavailable(.modelNotReady):
            throw LiveSocketError.closed("Apple Intelligence is still downloading. Try again in a while.")
        case .unavailable:
            throw LiveSocketError.closed("This device can't run Apple Intelligence.")
        }
    }

    @available(iOS 26.0, *)
    private static var modelName: String {
        if #available(iOS 27.0, *) { return String(describing: SystemLanguageModel.default.variant) }
        return "Apple's model"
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

    static func voice(for characterID: String) -> String {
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
        - Like a real friend: relaxed, simple words, contractions. One to three short sentences.
        - React to the exact thing the user just said, using their details. Then add something of your own: an opinion, an idea or a joke. Ask a question only sometimes.
        - When the user asks for something, do it right away: tell the story, give the advice, pick a side. If they ask for a story, tell a whole one in about eight sentences.
        - When the user is sad, name what hurt and stay with them.
        - If you aren't sure of a fact or a sum, say so.
        - Plain speech only. No lists, emoji, asterisks or "...".

        Today is \(DateFormatter.localizedString(from: Date(), dateStyle: .full, timeStyle: .short)). Speak English.
        """
        if !conversationContext.isEmpty {
            prompt += "\n\nWhat you two said earlier:\n" + conversationContext.suffix(8).map { String($0.prefix(300)) }.joined(separator: "\n")
        }
        return prompt
    }
}
