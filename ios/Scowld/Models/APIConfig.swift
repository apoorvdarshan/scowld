import Foundation

// MARK: - Live voice providers

/// The speech-to-speech providers Scowld talks to. Each one hears the microphone
/// directly and answers in its own voice over a single live connection, so there
/// is no separate speech-to-text or text-to-speech step.
nonisolated enum AIProvider: String, CaseIterable, Codable, Sendable {
    case gemini
    case openai
    case xai
    case elevenlabs
    case qwen
    case nova
    case openaiLive
    case lfm

    var displayName: String {
        switch self {
        case .gemini: "Google Gemini Live"
        case .openai: "OpenAI Realtime"
        case .lfm: "LFM3 Audio (On Device)"
        case .qwen: "Alibaba Qwen Realtime"
        case .nova: "Amazon Nova Sonic"
        case .openaiLive: "OpenAI GPT-Live"
        case .elevenlabs: "ElevenLabs Realtime"
        case .xai: "xAI Grok Voice"
        }
    }

    /// The provider's name alone, for messages such as "Add your Gemini API key".
    var shortName: String {
        switch self {
        case .gemini: "Gemini"
        case .openai: "OpenAI"
        case .lfm: "LFM3"
        case .qwen: "Qwen"
        case .nova: "AWS"
        case .openaiLive: "OpenAI Live"
        case .elevenlabs: "ElevenLabs"
        case .xai: "xAI"
        }
    }

    var availableModels: [String] {
        switch self {
        case .gemini:
            ["gemini-3.8-live", "gemini-3.8-live-extended-thinking"]
        case .openai:
            ["gpt-realtime-2.1-mini", "gpt-realtime-2.1"]
        case .lfm: ["LFM3-Audio-2B"]
        case .qwen: ["qwen3.8-omni-flash-realtime"]
        case .nova: ["amazon.nova-2-sonic-v1:0"]
        case .openaiLive: ["gpt-live-1.1"]
        case .elevenlabs:
            ["eleven_realtime_v1_mini", "eleven_realtime_v1_max"]
        case .xai:
            ["grok-voice-latest", "grok-voice-3.0"]
        }
    }

    var defaultModel: String {
        availableModels[0]
    }

    /// The provider's built-in female voices: the companion is a woman, so male
    /// and gender-neutral voices are left out. Scowld cannot add voices of its own.
    var voices: [LiveVoice] {
        switch self {
        case .gemini:
            [
                LiveVoice(id: "Leda", style: "Youthful"),
                LiveVoice(id: "Aoede", style: "Breezy"),
                LiveVoice(id: "Zephyr", style: "Bright"),
                LiveVoice(id: "Achernar", style: "Soft"),
                LiveVoice(id: "Vindemiatrix", style: "Gentle"),
                LiveVoice(id: "Sulafat", style: "Warm"),
                LiveVoice(id: "Laomedeia", style: "Upbeat"),
                LiveVoice(id: "Kore", style: "Firm"),
                LiveVoice(id: "Callirrhoe", style: "Easy-going"),
                LiveVoice(id: "Despina", style: "Smooth"),
                LiveVoice(id: "Autonoe", style: "Bright"),
                LiveVoice(id: "Erinome", style: "Clear"),
                LiveVoice(id: "Pulcherrima", style: "Forward"),
                LiveVoice(id: "Gacrux", style: "Mature"),
            ]
        case .openai:
            [
                LiveVoice(id: "marin", style: "Natural, warm"),
                LiveVoice(id: "shimmer", style: "Bright"),
                LiveVoice(id: "coral", style: "Friendly"),
                LiveVoice(id: "sage", style: "Calm"),
            ]
        case .lfm: [LiveVoice(id: "female", style: "Natural")]
        case .qwen: [LiveVoice(id: "Tina", style: "Bright")]
        case .nova: [LiveVoice(id: "tiffany", style: "Warm")]
        case .openaiLive: [LiveVoice(id: "marin", style: "Warm"), LiveVoice(id: "pearl", style: "Natural")]
        case .elevenlabs:
            [LiveVoice(id: "EXAVITQu4vr4xnSDxMaL", style: "Warm", displayName: "Sarah")]
        case .xai:
            [
                LiveVoice(id: "ara", style: "Warm, friendly"),
                LiveVoice(id: "eve", style: "Energetic"),
            ]
        }
    }

    var defaultVoice: String {
        voices[0].id
    }

    /// The voices that suit a character. Never empty: a provider without a male
    /// voice offers what it has.
    func voices(for gender: VoiceGender) -> [LiveVoice] {
        let matching = voices.filter { $0.gender == gender }
        return matching.isEmpty ? voices : matching
    }

    func defaultVoice(for gender: VoiceGender) -> String {
        voices(for: gender)[0].id
    }

    /// How camera frames reach the provider while the eye is on.
    var cameraSupport: LiveCameraSupport {
        switch self {
        case .gemini: .continuous
        case .openai: .perTurn
        case .lfm: .unsupported
        case .qwen: .continuous
        case .nova: .unsupported
        case .openaiLive: .unsupported
        case .xai, .elevenlabs: .unsupported
        }
    }

    /// Keychain key for this provider's API key. These match the keys earlier
    /// versions used, so a saved Gemini, OpenAI or xAI key keeps working.
    var keychainKey: String {
        "com.scowld.apikey.\(rawValue)"
    }

    var modelDefaultsKey: String {
        "com.scowld.live.model.\(rawValue)"
    }

    var voiceDefaultsKey: String {
        "com.scowld.live.voice.\(rawValue)"
    }

    /// Where to create an API key.
    var keyURL: URL {
        switch self {
        case .gemini: URL(string: "https://aistudio.google.com/apikey")!
        case .openai: URL(string: "https://platform.openai.com/api-keys")!
        case .lfm: URL(string: "https://docs.liquid.ai/lfm/models/lfm3-audio-2b")!
        case .qwen: URL(string: "https://modelstudio.console.alibabacloud.com/")!
        case .nova: URL(string: "https://console.aws.amazon.com/bedrock/")!
        case .openaiLive: URL(string: "https://platform.openai.com/api-keys")!
        case .elevenlabs: URL(string: "https://elevenlabs.io/app/settings/api-keys")!
        case .xai: URL(string: "https://console.x.ai")!
        }
    }

    var keyHost: String {
        keyURL.host() ?? keyURL.absoluteString
    }

    /// Retired or incompatible model IDs, including ones previously discoverable,
    /// mapped to their replacement. A saved selection moves to the replacement (see
    /// `HostedServiceConfig.selectedModel(for:)`).
    var retiredModels: [String: String] {
        switch self {
        case .gemini:
            [
                "genie-4": "gemini-3.8-live",
                "gemini-robotics-er-2-streaming-preview": "gemini-3.8-live",
                "gemini-2.5-flash-native-audio-latest": "gemini-3.8-live",
                "gemini-3.1-flash-live-preview": "gemini-3.8-live",
                "gemini-2.5-flash-native-audio-preview-12-2025": "gemini-3.8-live",
                "gemini-2.5-flash-native-audio-preview-09-2025": "gemini-3.8-live",
                "gemini-2.5-flash-preview-native-audio-dialog": "gemini-3.8-live",
                "gemini-2.0-flash-live-001": "gemini-3.8-live",
                "gemini-2.0-live-001": "gemini-3.8-live",
                "gemini-live-2.5-flash-preview": "gemini-3.8-live",
            ]
        case .openai:
            [
                "gpt-realtime": "gpt-realtime-2.1",
                "gpt-realtime-2025-08-28": "gpt-realtime-2.1",
                "gpt-4o-realtime": "gpt-realtime-2.1",
                "gpt-4o-realtime-preview": "gpt-realtime-2.1",
                "gpt-4o-realtime-preview-2024-10-01": "gpt-realtime-2.1",
                "gpt-4o-realtime-preview-2024-12-17": "gpt-realtime-2.1",
                "gpt-4o-realtime-preview-2025-06-03": "gpt-realtime-2.1",
                "gpt-realtime-mini": "gpt-realtime-2.1-mini",
                "gpt-realtime-mini-2025-10-06": "gpt-realtime-2.1-mini",
                "gpt-realtime-mini-2025-12-15": "gpt-realtime-2.1-mini",
                "gpt-4o-mini-realtime": "gpt-realtime-2.1-mini",
                "gpt-4o-mini-realtime-preview": "gpt-realtime-2.1-mini",
                "gpt-4o-mini-realtime-preview-2024-12-17": "gpt-realtime-2.1-mini",
            ]
        case .lfm: [:]
        case .qwen: [:]
        case .nova: [:]
        case .openaiLive: ["gpt-live-1": "gpt-live-1.1"]
        case .elevenlabs: [:]
        case .xai:
            ["grok-voice-2.0": "grok-voice-3.0"]
        }
    }
}

nonisolated enum VoiceGender: String, Codable, Sendable {
    case female, male
}

nonisolated struct LiveVoice: Identifiable, Hashable, Sendable {
    let id: String
    let style: String
    var displayName: String? = nil
    var gender = VoiceGender.female

    /// Gemini voices are capitalized already; OpenAI and xAI IDs are lowercase.
    var name: String {
        displayName ?? (id.prefix(1).uppercased() + id.dropFirst())
    }
}

nonisolated enum LiveCameraSupport: Sendable {
    /// A frame every couple of seconds while the camera is on (Gemini video input).
    case continuous
    /// The latest frame with each thing the user says.
    case perTurn
    /// The provider takes no images.
    case unsupported
}
