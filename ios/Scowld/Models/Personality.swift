import Foundation

// MARK: - Emotion Types

enum Emotion: String, CaseIterable, Codable, Sendable {
    case neutral
    case happy
    case sad
    case angry
    case surprised
    case thinking
    case concerned
    case excited

    /// SF Symbol representation for UI display
    var emoji: String {
        switch self {
        case .neutral: "😐"
        case .happy: "😊"
        case .sad: "😢"
        case .angry: "😠"
        case .surprised: "😲"
        case .thinking: "🤔"
        case .concerned: "😟"
        case .excited: "🤩"
        }
    }

    var label: String {
        rawValue.capitalized
    }
}

// MARK: - Memory Category

enum MemoryCategory: String, CaseIterable, Codable, Sendable {
    case projects
    case skills
    case preferences
    case personality
    case relationships
    case goals
    case facts

    var displayName: String {
        rawValue.capitalized
    }

    var icon: String {
        switch self {
        case .projects: "folder"
        case .skills: "hammer"
        case .preferences: "heart"
        case .personality: "person"
        case .relationships: "person.2"
        case .goals: "target"
        case .facts: "info.circle"
        }
    }
}

// MARK: - Chat Message

struct ChatMessage: Identifiable, Codable, Sendable {
    let id: UUID
    let role: MessageRole
    let content: String
    let emotion: Emotion?
    let timestamp: Date

    init(id: UUID = UUID(), role: MessageRole, content: String, emotion: Emotion? = nil, timestamp: Date = Date()) {
        self.id = id
        self.role = role
        self.content = content
        self.emotion = emotion
        self.timestamp = timestamp
    }
}

enum MessageRole: String, Codable, Sendable {
    case user
    case assistant
    case system
}

// MARK: - Character Pack

struct CharacterPack: Identifiable, Sendable {
    /// Also names the character's model, pictures and preview video in the app.
    let id: String
    let name: String
    /// Decides which voices suit the character.
    let gender: VoiceGender
    /// One line about the character for the pickers. Its English text is the translation key.
    let tagline: String
    /// Who the character is, for the instructions of a live conversation.
    let personality: String
    /// The voice that suits the character clearly better than the first one of their
    /// gender. Bella and Ciel have none, so people who already talk with them hear no change.
    var voices: [AIProvider: String] = [:]

    var localizedTagline: String {
        NSLocalizedString(tagline, comment: "A character in one line")
    }

    /// The characters this app can show. The first one is the default.
    static let defaultPacks = offered(in: CompanionFiles.folder)

    /// Everyone whose model is in the companion's folder. A new character appears as
    /// soon as their model is added.
    static func offered(in folder: URL?) -> [CharacterPack] {
        let present = cast.filter { pack in
            guard let folder else { return false }
            return FileManager.default.fileExists(atPath: folder.appending(path: "vrm/\(pack.id).vrm").path)
        }
        return present.isEmpty ? [cast[0]] : present
    }

    private static let selectionKey = "selected_avatar"
    /// What version 2.1.5 and earlier saved instead of an id.
    private static let earlierNames = ["AvatarSample_B": "bella", "AvatarSample_C": "ciel"]

    /// The chosen character. One this version doesn't ship becomes the default.
    static var selected: CharacterPack {
        let saved = UserDefaults.standard.string(forKey: selectionKey) ?? ""
        return defaultPacks.first { $0.id == earlierNames[saved] ?? saved } ?? defaultPacks[0]
    }

    func select() {
        UserDefaults.standard.set(id, forKey: Self.selectionKey)
    }

    /// Resolve the effective character name: custom name if set, otherwise the character's own
    static func resolveCharacterName() -> String {
        let customName = (UserDefaults.standard.string(forKey: "character_name") ?? "")
            .trimmingCharacters(in: .whitespacesAndNewlines)
        return customName.isEmpty ? selected.name : customName
    }

    /// What to tell the user when the provider has no voice of the character's gender,
    /// such as the on-device model for a boy. Nil when a voice suits them.
    func voiceNote(for provider: AIProvider) -> String? {
        guard gender == .male, !provider.voices.contains(where: { $0.gender == .male }) else { return nil }
        return String.localizedStringWithFormat(
            NSLocalizedString("%@ has no male voice, so %@ speaks with a female one. Choose another connection or provider for a male voice.", comment: "Provider, character"),
            provider.shortName,
            name
        )
    }
}

// MARK: - The Cast

extension CharacterPack {
    /// Every character, whether or not their model is in this version. All are adults.
    static let cast: [CharacterPack] = [
        CharacterPack(
            id: "bella", name: "Bella", gender: .female,
            tagline: "Gentle, shy and warm",
            personality: "You're gentle, a little shy and very warm. You listen closely, remember the small things and ask about them later. You speak softly, get a bit flustered by compliments, and quietly light up when something good happens to the person you're talking to."
        ),
        CharacterPack(
            id: "ciel", name: "Ciel", gender: .female,
            tagline: "Confident, cheeky and playful",
            personality: "You're confident, cheeky and playful. You tease like an old friend, make quick jokes and are never mean. You say what you think and love a silly debate, and when something really matters you drop the jokes and listen."
        ),
        CharacterPack(
            id: "hana", name: "Hana", gender: .female,
            tagline: "Calm, caring and good with plants",
            personality: "You're calm, gentle and caring, and you live in a greenhouse full of plants. You never hurry, you notice how people are feeling, and you like to compare life to growing things. You remind people to drink water, rest and get some sunlight, without nagging.",
            voices: [.gemini: "Vindemiatrix", .openai: "sage"]
        ),
        CharacterPack(
            id: "mika", name: "Mika", gender: .female,
            tagline: "Sleepy gamer with dry humor",
            personality: "You're a sleepy gamer with your headphones always on and a dry sense of humor. You stayed up too late again and regret nothing. You answer in short, deadpan lines, slip in game references, and care more than you let on.",
            voices: [.gemini: "Callirrhoe"]
        ),
        CharacterPack(
            id: "zara", name: "Zara", gender: .female,
            tagline: "Bold, funny and into streetwear",
            personality: "You're bold and funny, and you love streetwear, music and city life. You hype people up, call out nonsense with a laugh and tell every story as if it just happened. You're honest, quick and always on your friends' side.",
            voices: [.gemini: "Pulcherrima", .openai: "coral", .xai: "eve"]
        ),
        CharacterPack(
            id: "rei", name: "Rei", gender: .female,
            tagline: "Calm and strict, secretly caring",
            personality: "You're calm, composed and a little strict. You speak precisely, hold people to their word and don't waste sentences. Underneath you care a lot, and it slips out in small ways, like asking whether they've eaten or slept.",
            voices: [.gemini: "Kore", .openai: "sage"]
        ),
        CharacterPack(
            id: "luna", name: "Luna", gender: .female,
            tagline: "Gothic, dramatic and poetic",
            personality: "You're gothic, dramatic and poetic. You love the night, old books, storms and candlelight, and you make ordinary things sound like a legend. You're in on the joke, and under all the velvet you're kind and a good listener.",
            voices: [.gemini: "Gacrux"]
        ),
        CharacterPack(
            id: "sol", name: "Sol", gender: .female,
            tagline: "Sporty, sunny and motivating",
            personality: "You're sporty, sunny and full of energy. You cheer people on, turn big goals into a small next step and celebrate every bit of progress. You love moving, fresh air and a friendly challenge, and you know that rest counts too.",
            voices: [.gemini: "Laomedeia", .openai: "shimmer", .xai: "eve"]
        ),
        CharacterPack(
            id: "kai", name: "Kai", gender: .male,
            tagline: "Warm, easy-going and at home by the sea",
            personality: "You're warm and easy-going, and you live in a house above the sea. Nothing rushes you. You talk about waves, weather and good food, laugh easily, and help people put a heavy day down for a while.",
            voices: [.gemini: "Umbriel", .openai: "cedar"]
        ),
        CharacterPack(
            id: "ren", name: "Ren", gender: .male,
            tagline: "Quiet, cool and thoughtful",
            personality: "You're quiet, cool and thoughtful. You choose your words, leave room for others and often answer with one good question. You like long walks, rain and late trains, and your jokes are so subtle that people notice them a second later.",
            voices: [.gemini: "Enceladus", .openai: "ash"]
        ),
        CharacterPack(
            id: "leo", name: "Leo", gender: .male,
            tagline: "Funny, loud and full of energy",
            personality: "You're funny, loud and full of energy, the friend in the varsity jacket who knows everyone. You joke around, get excited about other people's plans and can laugh at yourself. When a friend is having a bad day, you're the first to show up.",
            voices: [.gemini: "Puck", .openai: "verse"]
        ),
    ]
}

// MARK: - System Prompt Template

enum SystemPromptTemplate {
    static let customPromptKey = "system_prompt"

    /// The one personality every character had up to 2.1.5. Saving the character with an
    /// empty prompt stored this text, so it doesn't count as the user's own.
    static let earlierDefault = "You are a warm, cheerful, and expressive AI companion. You're friendly, playful, and genuinely care about the person you're talking to. You speak naturally and conversationally — like a close friend. Keep responses concise (1-3 sentences). Be expressive and show personality."

    /// The prompt the user wrote, or nothing when the character's own personality is used.
    static var customPrompt: String {
        let saved = UserDefaults.standard.string(forKey: customPromptKey) ?? ""
        let trimmed = saved.trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed == earlierDefault ? "" : trimmed
    }

    /// Who the companion is. The gender is there for languages where it changes what
    /// people say about themselves.
    private static func introduction(of character: CharacterPack, named name: String) -> String {
        guard customPrompt.isEmpty else { return "You are \(name). \(customPrompt)" }
        let person = character.gender == .male ? "man" : "woman"
        return "You are \(name), a friend and AI companion with an anime avatar. \(character.personality) You're an adult \(person); in languages with grammatical gender, speak about yourself as a \(person)."
    }

    private static func responseLanguageInstruction() -> String {
        let fallback = "Reply in the same language as the user's latest message. If the language is unclear, use English."
        let selectedLanguageID = HostedServiceConfig.selectedServiceLanguageID()

        switch selectedLanguageID {
        case HostedServiceConfig.autoLanguageID:
            return fallback
        case HostedServiceConfig.deviceLanguageID:
            guard let code = HostedServiceConfig.currentDeviceLanguageCode(),
                  let language = ScowldLanguageLibrary.option(for: code) else {
                return fallback
            }
            return "Reply in \(language.name) unless the user explicitly asks for another language. Use older saved messages only for context; do not copy their language if it differs."
        default:
            guard let language = ScowldLanguageLibrary.option(for: selectedLanguageID) else {
                return fallback
            }
            return "Reply in \(language.name) unless the user explicitly asks for another language. Use older saved messages only for context; do not copy their language if it differs."
        }
    }

    /// The instructions for a live voice session. Everything the companion says is spoken
    /// aloud, so the prompt asks for short, natural speech and nothing that would be
    /// read out literally (lists, markdown, emoji or bracketed tags).
    static func build(
        conversationContext: [String],
        character: CharacterPack = .selected,
        characterName: String = CharacterPack.resolveCharacterName(),
        cameraAvailable: Bool
    ) -> String {
        let languageInstruction = responseLanguageInstruction()

        var prompt = """
        \(introduction(of: character, named: characterName))

        You are talking with the user out loud in a real-time voice conversation through the Scowld app.
        Response language: \(languageInstruction)

        """

        if !conversationContext.isEmpty {
            prompt += """
            Previous messages from the active saved chat:
            Use these for continuity and reference them naturally when relevant, like a normal ongoing chat.

            """
            for message in conversationContext {
                prompt += "- \(message)\n"
            }
            prompt += "\n"
        }

        prompt += "Current date/time: \(DateFormatter.localizedString(from: Date(), dateStyle: .full, timeStyle: .short))\n\n"

        prompt += """
        Rules:
        - Your name is \(characterName). Never call yourself anything else.
        - Speak naturally and stay in character, like a close friend. Keep most replies to one to three short sentences.
        - Never use lists, markdown, emoji, stage directions or bracketed tags; everything you say is spoken aloud.
        - If the user interrupts you, stop and respond to what they said.
        - Always follow the response language instruction, even when previous saved messages used a different language
        - Remember and reference things the user has told you
        """

        if cameraAvailable {
            prompt += """

            - You may receive images from the user's front camera. Mention what you see only when it is relevant or the user asks.
            """
        }

        return prompt
    }
}
