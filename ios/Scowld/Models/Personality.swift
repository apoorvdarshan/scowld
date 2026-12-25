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

struct CharacterPack: Identifiable, Codable, Sendable {
    /// Also names the character's model, images and preview video in the app.
    let id: String
    let name: String

    /// The characters to choose from. The first one is the default.
    static let defaultPacks: [CharacterPack] = [
        CharacterPack(id: "bella", name: "Bella"),
        CharacterPack(id: "ciel", name: "Ciel"),
    ]

    private static let selectionKey = "selected_avatar"
    /// What version 2.1.5 and earlier saved instead of an id.
    private static let earlierNames = ["AvatarSample_B": "bella", "AvatarSample_C": "ciel"]

    /// The chosen character. One this version no longer ships becomes the default.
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
}

// MARK: - System Prompt Template

enum SystemPromptTemplate {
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

    /// The instructions for a live voice session. Everything Bella says is spoken
    /// aloud, so the prompt asks for short, natural speech and nothing that would be
    /// read out literally (lists, markdown, emoji or bracketed tags).
    static func build(conversationContext: [String], characterName: String = "Bella", cameraAvailable: Bool) -> String {
        let customPrompt = UserDefaults.standard.string(forKey: "system_prompt") ?? ""
        let personality = customPrompt.isEmpty
            ? "You are \(characterName), a friendly and expressive AI companion with an anime avatar. You are warm, curious, and genuinely care about the person you're talking to. You're cheerful and engaging, with a playful personality."
            : "You are \(characterName). \(customPrompt)"
        let languageInstruction = responseLanguageInstruction()

        var prompt = """
        \(personality)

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
        - Speak naturally and warmly, like a close friend. Keep most replies to one to three short sentences.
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
