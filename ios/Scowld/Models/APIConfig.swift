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
    case meta
    case lfm

    var displayName: String {
        switch self {
        case .gemini: "Google Gemini Live"
        case .openai: "OpenAI Realtime"
        case .lfm: "LFM3 Audio (On Device)"
        case .qwen: "Alibaba Qwen Realtime"
        case .nova: "Amazon Nova Sonic"
        case .openaiLive: "OpenAI GPT-Live"
        case .meta: "Meta Muse Realtime Voice"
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
        case .meta: "Meta"
        case .elevenlabs: "ElevenLabs"
        case .xai: "xAI"
        }
    }

    var availableModels: [String] {
        switch self {
        case .gemini:
            ["gemini-live-1", "gemini-4-live"]
        case .openai:
            ["gpt-realtime-2.1-mini", "gpt-realtime-2.1"]
        case .lfm: ["LFM3-Audio-2B"]
        case .qwen: ["qwen3.8-omni-flash-realtime"]
        case .nova: ["amazon.nova-2-5-sonic", "amazon.nova-2-sonic-v1:0"]
        case .openaiLive: ["gpt-live-1.2", "gpt-live-1.1"]
        case .meta: ["muse-realtime-voice-1.0"]
        case .elevenlabs:
            ["eleven_realtime_v1_mini", "eleven_realtime_v1_max"]
        case .xai:
            ["grok-voice-latest", "grok-voice-3.0"]
        }
    }

    var defaultModel: String {
        availableModels[0]
    }

    /// The provider's built-in voices, the best one of each gender first. Genders are the
    /// provider's own where it states them; OpenAI Realtime's go by how the voices sound,
    /// ElevenLabs' by the voice each one replaced. Gender-neutral voices are left out.
    /// Scowld cannot add voices of its own.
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
                LiveVoice(id: "Achird", style: "Friendly", gender: .male),
                LiveVoice(id: "Puck", style: "Upbeat", gender: .male),
                LiveVoice(id: "Umbriel", style: "Easy-going", gender: .male),
                LiveVoice(id: "Algieba", style: "Smooth", gender: .male),
                LiveVoice(id: "Enceladus", style: "Breathy", gender: .male),
                LiveVoice(id: "Zubenelgenubi", style: "Casual", gender: .male),
                LiveVoice(id: "Sadachbia", style: "Lively", gender: .male),
                LiveVoice(id: "Fenrir", style: "Excitable", gender: .male),
                LiveVoice(id: "Iapetus", style: "Clear", gender: .male),
                LiveVoice(id: "Schedar", style: "Even", gender: .male),
                LiveVoice(id: "Orus", style: "Firm", gender: .male),
                LiveVoice(id: "Alnilam", style: "Firm", gender: .male),
                LiveVoice(id: "Charon", style: "Informative", gender: .male),
                LiveVoice(id: "Rasalgethi", style: "Informative", gender: .male),
                LiveVoice(id: "Sadaltager", style: "Knowledgeable", gender: .male),
                LiveVoice(id: "Algenib", style: "Gravelly", gender: .male),
            ]
        case .openai:
            [
                LiveVoice(id: "marin", style: "Natural, warm"),
                LiveVoice(id: "shimmer", style: "Bright"),
                LiveVoice(id: "coral", style: "Friendly"),
                LiveVoice(id: "sage", style: "Calm"),
                LiveVoice(id: "cedar", style: "Natural, lower", gender: .male),
                LiveVoice(id: "ash", style: "Steady", gender: .male),
                LiveVoice(id: "echo", style: "Smooth", gender: .male),
                LiveVoice(id: "verse", style: "Lively", gender: .male),
                LiveVoice(id: "ballad", style: "Expressive", gender: .male),
            ]
        case .lfm: [LiveVoice(id: "female", style: "Natural")]
        case .qwen:
            [
                LiveVoice(id: "Tina", style: "Sweet, cozy"),
                LiveVoice(id: "Serena", style: "Gentle"),
                LiveVoice(id: "Jennifer", style: "Cinematic, American"),
                LiveVoice(id: "Mione", style: "Mature, British"),
                LiveVoice(id: "Katerina", style: "Mature, rich"),
                LiveVoice(id: "Cici", style: "Lively, sweet"),
                LiveVoice(id: "Roya", style: "Sporty, free-spirited"),
                LiveVoice(id: "Qiao", style: "Sweet, spirited"),
                LiveVoice(id: "Marina", style: "Worldly"),
                LiveVoice(id: "Cindy", style: "Sweet, Taiwanese"),
                LiveVoice(id: "Angel", style: "Sweet, Taiwanese"),
                LiveVoice(id: "Kiki", style: "Sweet, Cantonese"),
                LiveVoice(id: "Sunny", style: "Sweet, Sichuanese"),
                LiveVoice(id: "Sohee", style: "Warm, Korean"),
                LiveVoice(id: "Sonrisa", style: "Warm, Latin American"),
                LiveVoice(id: "Bea", style: "Sweet, Filipino"),
                LiveVoice(id: "Hana", style: "Mature, Vietnamese"),
                LiveVoice(id: "Chloe", style: "Malaysian"),
                LiveVoice(id: "Griet", style: "Mature, Dutch"),
                LiveVoice(id: "Ingrid", style: "Norwegian"),
                LiveVoice(id: "Sigga", style: "Icelandic"),
                LiveVoice(id: "Andre", style: "Natural, steady", gender: .male),
                LiveVoice(id: "Aiden", style: "Young, American", gender: .male),
                LiveVoice(id: "Evan", style: "Youthful", gender: .male),
                LiveVoice(id: "Raymond", style: "Clear, casual", gender: .male),
                LiveVoice(id: "Wil", style: "Hong Kong–Taiwan accent", gender: .male),
                LiveVoice(id: "Eric", style: "Lively, Sichuanese", gender: .male),
                LiveVoice(id: "Emilien", style: "Romantic, French", gender: .male),
                LiveVoice(id: "Dolce", style: "Laid-back, Italian", gender: .male),
                LiveVoice(id: "Bodega", style: "Warm, Spanish", gender: .male),
                LiveVoice(id: "Jakub", style: "Charismatic, Polish", gender: .male),
                LiveVoice(id: "Rizky", style: "Young, Indonesian", gender: .male),
            ]
        case .nova:
            // Only the first of each gender speaks every language Nova Sonic knows.
            [
                LiveVoice(id: "tiffany", style: "Warm, multilingual"),
                LiveVoice(id: "amy", style: "British"),
                LiveVoice(id: "olivia", style: "Australian"),
                LiveVoice(id: "kiara", style: "Indian English, Hindi"),
                LiveVoice(id: "ambre", style: "French"),
                LiveVoice(id: "beatrice", style: "Italian"),
                LiveVoice(id: "tina", style: "German"),
                LiveVoice(id: "lupe", style: "Spanish"),
                LiveVoice(id: "carolina", style: "Portuguese"),
                LiveVoice(id: "matthew", style: "Natural, multilingual", gender: .male),
                LiveVoice(id: "arjun", style: "Indian English, Hindi", gender: .male),
                LiveVoice(id: "florian", style: "French", gender: .male),
                LiveVoice(id: "lorenzo", style: "Italian", gender: .male),
                LiveVoice(id: "lennart", style: "German", gender: .male),
                LiveVoice(id: "carlos", style: "Spanish", gender: .male),
                LiveVoice(id: "leo", style: "Portuguese", gender: .male),
            ]
        case .openaiLive:
            [
                LiveVoice(id: "marin", style: "Warm"),
                LiveVoice(id: "gleam", style: "American"),
                LiveVoice(id: "delta", style: "Southern US"),
                LiveVoice(id: "halo", style: "British"),
                LiveVoice(id: "willow", style: "Irish"),
                LiveVoice(id: "pearl", style: "Australian"),
                LiveVoice(id: "quartz", style: "Australian"),
                LiveVoice(id: "aabha", style: "Indian English"),
                LiveVoice(id: "nira", style: "Hindi"),
                LiveVoice(id: "luciernaga", style: "Mexican Spanish", displayName: "Luciérnaga"),
                LiveVoice(id: "calandria", style: "Argentine Spanish"),
                LiveVoice(id: "senda", style: "Spanish"),
                LiveVoice(id: "bossa", style: "Brazilian Portuguese"),
                LiveVoice(id: "brise", style: "French"),
                LiveVoice(id: "nuri", style: "German"),
                LiveVoice(id: "juni", style: "German"),
                LiveVoice(id: "yaz", style: "Turkish"),
                LiveVoice(id: "yomna", style: "Arabic"),
                LiveVoice(id: "harema", style: "Japanese"),
                LiveVoice(id: "noeul", style: "Korean"),
                LiveVoice(id: "bailin", style: "Mandarin"),
                LiveVoice(id: "meridian", style: "American", gender: .male),
                LiveVoice(id: "cinder", style: "Southern US", gender: .male),
                LiveVoice(id: "vesper", style: "British", gender: .male),
                LiveVoice(id: "stone", style: "Irish", gender: .male),
                LiveVoice(id: "ripple", style: "Australian", gender: .male),
                LiveVoice(id: "beacon", style: "Filipino English", gender: .male),
                LiveVoice(id: "destello", style: "Mexican Spanish", gender: .male),
                LiveVoice(id: "compas", style: "Argentine Spanish", displayName: "Compás", gender: .male),
                LiveVoice(id: "hornero", style: "Argentine Spanish", gender: .male),
                LiveVoice(id: "lino", style: "Spanish", gender: .male),
                LiveVoice(id: "tempo", style: "Brazilian Portuguese", gender: .male),
                LiveVoice(id: "sillage", style: "French", gender: .male),
                LiveVoice(id: "flitz", style: "German", gender: .male),
                LiveVoice(id: "orkun", style: "Turkish", gender: .male),
                LiveVoice(id: "nader", style: "Arabic", gender: .male),
                LiveVoice(id: "shida", style: "Japanese", gender: .male),
                LiveVoice(id: "sandeul", style: "Korean", gender: .male),
                LiveVoice(id: "tanyang", style: "Mandarin", gender: .male),
            ]
        case .meta:
            // A choice from over 200, with one of each gender for every language that
            // both Meta and the app offer.
            [
                LiveVoice(id: "jade", style: "Rounded, smooth"),
                LiveVoice(id: "poppy", style: "Warm"),
                LiveVoice(id: "marina", style: "Airy, friendly"),
                LiveVoice(id: "merino", style: "Tender"),
                LiveVoice(id: "river", style: "Low, soothing"),
                LiveVoice(id: "tulip", style: "Clear, warm"),
                LiveVoice(id: "island", style: "Curious"),
                LiveVoice(id: "rapids", style: "Energetic"),
                LiveVoice(id: "opal", style: "Bright, rounded"),
                LiveVoice(id: "skylark", style: "Friendly, Mexican Spanish"),
                LiveVoice(id: "sunshine", style: "Relaxed, Spanish"),
                LiveVoice(id: "bluebird", style: "Friendly, Brazilian"),
                LiveVoice(id: "tangerine", style: "Friendly, Portuguese"),
                LiveVoice(id: "flannel", style: "Gentle, French"),
                LiveVoice(id: "canary", style: "Friendly, German"),
                LiveVoice(id: "moonlight", style: "Composed, Italian"),
                LiveVoice(id: "rainfall", style: "Friendly, Hindi"),
                LiveVoice(id: "spring", style: "Nurturing, Japanese"),
                LiveVoice(id: "kite", style: "Friendly, Korean"),
                LiveVoice(id: "seashore", style: "Friendly, Mandarin"),
                LiveVoice(id: "autumn", style: "Warm", gender: .male),
                LiveVoice(id: "coast", style: "Casual", gender: .male),
                LiveVoice(id: "copper", style: "Velvety, warm", gender: .male),
                LiveVoice(id: "hazel", style: "Low, warm", gender: .male),
                LiveVoice(id: "haven", style: "Airy, comforting", gender: .male),
                LiveVoice(id: "oasis", style: "Rich, gentle", gender: .male),
                LiveVoice(id: "moss", style: "Soothing", gender: .male),
                LiveVoice(id: "sun", style: "Cheerful, sunny", gender: .male),
                LiveVoice(id: "planet", style: "Cheerful", gender: .male),
                LiveVoice(id: "monument", style: "Calm, Mexican Spanish", gender: .male),
                LiveVoice(id: "rocket", style: "Friendly, Spanish", gender: .male),
                LiveVoice(id: "scooter", style: "Friendly, Brazilian", gender: .male),
                LiveVoice(id: "firework", style: "Friendly, Portuguese", gender: .male),
                LiveVoice(id: "cedar", style: "Gentle, French", gender: .male),
                LiveVoice(id: "comet", style: "Friendly, German", gender: .male),
                LiveVoice(id: "boulder", style: "Composed, Italian", gender: .male),
                LiveVoice(id: "lakeshore", style: "Friendly, Hindi", gender: .male),
                LiveVoice(id: "swan", style: "Gentle, Japanese", gender: .male),
                LiveVoice(id: "skateboard", style: "Friendly, Korean", gender: .male),
                LiveVoice(id: "sunrise", style: "Friendly, Mandarin", gender: .male),
            ]
        case .elevenlabs:
            // ElevenLabs' own Voice Library voices. The Default voices the app offered
            // before, such as Sarah, stop working on December 31, 2026.
            [
                LiveVoice(id: "OZ0L6eISlOejga3XjDFt", style: "Warm, soft", displayName: "Talia"),
                LiveVoice(id: "g7LVvkPWALzPxOQbF6OE", style: "Upbeat, natural", displayName: "Jade"),
                LiveVoice(id: "QtY3JBOUKEB5xzrRfOKc", style: "Friendly, casual", displayName: "Maisie"),
                LiveVoice(id: "7QN34D2r3hCNwbOYIeK0", style: "Effortless, cool", displayName: "Warren", gender: .male),
                LiveVoice(id: "l7kNoIfnJKPg7779LI2t", style: "Natural, helpful", displayName: "Eddie", gender: .male),
                LiveVoice(id: "AaOhDHYJ1XLZk74lXhdE", style: "Trusted guide", displayName: "Caleb", gender: .male),
            ]
        case .xai:
            [
                LiveVoice(id: "ara", style: "Warm, friendly"),
                LiveVoice(id: "eve", style: "Energetic"),
                LiveVoice(id: "rex", style: "Confident", gender: .male),
                LiveVoice(id: "leo", style: "Strong", gender: .male),
            ]
        }
    }

    /// The voice of a companion whose gender isn't considered.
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
        case .xai, .elevenlabs, .meta: .unsupported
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
        case .meta: URL(string: "https://dev.meta.ai/")!
        case .elevenlabs: URL(string: "https://elevenlabs.io/app/api/api-keys")!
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
                "genie-4": "gemini-live-1",
                "gemini-robotics-er-2-streaming-preview": "gemini-live-1",
                "gemini-3.8-live": "gemini-live-1",
                "gemini-3.8-live-extended-thinking": "gemini-live-1",
                "gemini-3.1-flash-live-preview": "gemini-live-1",
                "gemini-2.5-flash-native-audio-latest": "gemini-live-1",
                "gemini-2.5-flash-native-audio-preview-12-2025": "gemini-live-1",
                "gemini-2.5-flash-native-audio-preview-09-2025": "gemini-live-1",
                "gemini-2.5-flash-preview-native-audio-dialog": "gemini-live-1",
                "gemini-2.0-flash-live-001": "gemini-live-1",
                "gemini-2.0-live-001": "gemini-live-1",
                "gemini-live-2.5-flash-preview": "gemini-live-1",
            ]
        case .openai:
            [
                "gpt-realtime-2": "gpt-realtime-2.1",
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
        case .qwen:
            [
                "qwen3-omni-flash-realtime": "qwen3.8-omni-flash-realtime",
                "qwen3-omni-flash-realtime-2025-12-01": "qwen3.8-omni-flash-realtime",
                "qwen3-omni-flash-realtime-2025-09-15": "qwen3.8-omni-flash-realtime",
                "qwen-omni-turbo-realtime": "qwen3.8-omni-flash-realtime",
                "qwen-omni-turbo-realtime-latest": "qwen3.8-omni-flash-realtime",
                "qwen-omni-turbo-realtime-2025-05-08": "qwen3.8-omni-flash-realtime",
            ]
        case .nova: ["amazon.nova-sonic-v1:0": "amazon.nova-2-5-sonic"]
        case .openaiLive: ["gpt-live-1": "gpt-live-1.1"]
        case .meta: [:]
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
