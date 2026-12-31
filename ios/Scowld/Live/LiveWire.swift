import Foundation

// MARK: - Session settings and events

nonisolated struct LiveSessionConfig: Sendable, Equatable {
    let provider: AIProvider
    let model: String
    let voice: String
    let apiKey: String
    let instructions: String
    /// The app's code for the language of the replies, if one is set. The instructions name
    /// it too; this is for providers that have to know it to hear the user right.
    var language: String?
    var allowsInterruption = true
}

/// What a provider says during a live session, in one shared vocabulary.
nonisolated enum LiveEvent: Equatable, Sendable {
    /// The session is configured and accepts audio and text.
    case ready
    /// Part of the companion's reply: 16-bit little-endian mono PCM at the wire's output rate.
    /// OpenAI names the reply item, so playback can be cut at the right point on interruption.
    case audio(Data, itemID: String?)
    /// Part of the transcript of what the companion is saying.
    case assistantText(String)
    /// The transcript of what the user said: a part to append, or the whole utterance so far.
    case userText(String, replacing: Bool)
    /// The user started speaking (OpenAI and xAI report this; it also ends any reply in progress).
    case userSpeechStarted
    /// The provider stopped its reply because the user spoke (Gemini).
    case interrupted
    /// The companion finished its turn.
    case turnComplete
    /// Gemini: a handle that resumes this session on a new connection.
    case resumptionHandle(String)
    /// Gemini: this connection will close soon; reconnect with the latest handle.
    case goAway
    /// Scowld Premium: no minutes are left, so the relay is ending the conversation.
    case premiumOutOfMinutes
    /// Scowld Premium couldn't reach Gemini or check the purchases.
    case premiumUnavailable
    /// The provider reported a problem; the session continues unless it also closes.
    case error(String)
    /// The connection ended. The message explains an unexpected end.
    case closed(String?)
}

// MARK: - Wire protocol

/// How one provider frames a live session on the wire.
nonisolated protocol LiveWire: Sendable {
    /// Sample rate of the microphone audio the provider expects (16-bit mono PCM).
    var inputSampleRate: Double { get }
    /// Sample rate of the reply audio the provider sends (16-bit mono PCM).
    var outputSampleRate: Double { get }
    /// Whether the session is ready only after the provider acknowledges the setup.
    var waitsForSetupAcknowledgement: Bool { get }
    /// Whether the provider expects audio all the time, so that even a preview without a
    /// microphone has to send silence.
    var needsContinuousAudio: Bool { get }
    /// Whether the provider says when a reply ends. Those that listen while they speak don't,
    /// so there the user's next words, or the end of the sound, end a reply.
    var reportsTurns: Bool { get }

    func request(for config: LiveSessionConfig) throws -> URLRequest
    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String]
    func audioMessage(_ pcm16: Data) -> String
    /// Text, optionally with a camera frame, followed by a request for a reply. Settings
    /// uses it to have a voice read a preview line.
    func textMessages(_ text: String, image: Data?) -> [String]
    /// A camera frame on its own (no reply requested). Empty if the provider takes no images.
    func imageMessages(_ jpeg: Data) -> [String]
    /// Tells the provider how much of a reply the user actually heard, or nil if unsupported.
    func truncateMessage(itemID: String, audioEndMs: Int) -> String?
    func parse(_ message: String) -> [LiveEvent]
}

nonisolated extension LiveWire {
    var needsContinuousAudio: Bool { false }
    var reportsTurns: Bool { true }

    /// Native transports (Bedrock and on-device inference) do not open WebSockets.
    func request(for config: LiveSessionConfig) throws -> URLRequest { throw LiveSocketError.unexpectedMessage }
}

// MARK: - Scowld Premium

/// Scowld Premium: Gemini Live through Scowld's relay (web/src/premium-account.js),
/// which adds Scowld's key, fixes the model and meters the minutes. Instead of a
/// key, the app sends its RevenueCat app user ID (`config.apiKey`).
nonisolated struct ScowldPremiumWire: LiveWire {
    static let endpoint = "wss://scowld.xyz/api/live"
    private let gemini = GeminiLiveWire()

    var inputSampleRate: Double { gemini.inputSampleRate }
    var outputSampleRate: Double { gemini.outputSampleRate }
    var waitsForSetupAcknowledgement: Bool { gemini.waitsForSetupAcknowledgement }

    func request(for config: LiveSessionConfig) -> URLRequest {
        var request = URLRequest(url: URL(string: Self.endpoint)!)
        request.setValue(config.apiKey, forHTTPHeaderField: "X-Scowld-User")
        return request
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        gemini.setupMessages(for: config, resumptionHandle: resumptionHandle)
    }

    func audioMessage(_ pcm16: Data) -> String { gemini.audioMessage(pcm16) }
    func textMessages(_ text: String, image: Data?) -> [String] { gemini.textMessages(text, image: image) }
    func imageMessages(_ jpeg: Data) -> [String] { gemini.imageMessages(jpeg) }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { nil }

    func parse(_ message: String) -> [LiveEvent] {
        // The relay adds {"scowld": {"event": ...}} notices to Gemini's stream.
        if let notice = LiveJSON.object(message)?["scowld"] as? [String: Any] {
            switch notice["event"] as? String {
            case "out_of_minutes": return [.premiumOutOfMinutes]
            case "unavailable": return [.premiumUnavailable]
            default: return []
            }
        }
        return gemini.parse(message)
    }
}

nonisolated extension AIProvider {
    var wire: any LiveWire {
        switch self {
        case .gemini: GeminiLiveWire(thinks: UserDefaults.standard.bool(forKey: GeminiLiveWire.thinkingKey))
        case .openai: OpenAIRealtimeWire()
        case .xai: XAIVoiceWire()
        case .qwen: QwenWire(workspace: UserDefaults.standard.string(forKey: QwenWire.workspaceKey) ?? "")
        case .qwenLive: QwenLiveWire(workspace: UserDefaults.standard.string(forKey: QwenWire.workspaceKey) ?? "")
        case .lfm: LocalAudioWire()
        case .nova: NovaWire()
        case .openaiLive: GPTLiveWire(delegatesReasoning: UserDefaults.standard.bool(forKey: GPTLiveWire.delegationKey))
        case .meta: MetaVoiceWire()
        case .elevenlabs: ElevenRealtimeWire()
        }
    }
}

// MARK: - Gemini Live

/// Gemini Live API over a raw WebSocket (BidiGenerateContent).
nonisolated struct GeminiLiveWire: LiveWire {
    static let thinkingKey = "scowld.gemini.thinking"
    /// Reason about harder questions before answering.
    var thinks = false
    let inputSampleRate = 16_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true

    static let endpoint = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent"

    /// Whether a model takes a thinking level. Earlier Live models refuse the setting.
    static func canThink(model: String) -> Bool {
        ["gemini-live-1", "gemini-4-live"].contains { model == $0 || model == "models/\($0)" }
    }

    func request(for config: LiveSessionConfig) -> URLRequest {
        var request = URLRequest(url: URL(string: Self.endpoint)!)
        // The key goes in a header, never the URL, so it cannot end up in logged URLs.
        request.setValue(config.apiKey, forHTTPHeaderField: "x-goog-api-key")
        return request
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        let model = config.model.hasPrefix("models/") ? config.model : "models/\(config.model)"
        var resumption: [String: Any] = [:]
        if let resumptionHandle { resumption["handle"] = resumptionHandle }
        var generation: [String: Any] = [
            "responseModalities": ["AUDIO"],
            "speechConfig": ["voiceConfig": ["prebuiltVoiceConfig": ["voiceName": config.voice]]],
        ]
        if thinks, Self.canThink(model: model) {
            generation["thinkingConfig"] = ["thinkingLevel": "MEDIUM"]
        }
        var setup: [String: Any] = [
            "model": model,
            "generationConfig": generation,
            "systemInstruction": ["parts": [["text": config.instructions]]],
            "inputAudioTranscription": [String: Any](),
            "outputAudioTranscription": [String: Any](),
            // Without compression an audio session ends after 15 minutes, and one with
            // camera frames after 2.
            "contextWindowCompression": ["slidingWindow": [String: Any]()],
            "sessionResumption": resumption,
        ]
        if !config.allowsInterruption {
            setup["realtimeInputConfig"] = ["activityHandling": "NO_INTERRUPTION"]
        }
        return [LiveJSON.string(["setup": setup])]
    }

    func audioMessage(_ pcm16: Data) -> String {
        LiveJSON.string(["realtimeInput": ["audio": [
            "data": pcm16.base64EncodedString(),
            "mimeType": "audio/pcm;rate=16000",
        ]]])
    }

    func textMessages(_ text: String, image: Data?) -> [String] {
        (image.map(imageMessages) ?? []) + [LiveJSON.string(["realtimeInput": ["text": text]])]
    }

    func imageMessages(_ jpeg: Data) -> [String] {
        [LiveJSON.string(["realtimeInput": ["video": [
            "data": jpeg.base64EncodedString(),
            "mimeType": "image/jpeg",
        ]]])]
    }

    func truncateMessage(itemID: String, audioEndMs: Int) -> String? {
        nil
    }

    func parse(_ message: String) -> [LiveEvent] {
        guard let json = LiveJSON.object(message) else { return [] }
        var events: [LiveEvent] = []
        if json["setupComplete"] != nil {
            events.append(.ready)
        }
        if let content = json["serverContent"] as? [String: Any] {
            let parts = (content["modelTurn"] as? [String: Any])?["parts"] as? [[String: Any]] ?? []
            for part in parts {
                guard let inline = part["inlineData"] as? [String: Any],
                      (inline["mimeType"] as? String)?.hasPrefix("audio/") == true,
                      let base64 = inline["data"] as? String,
                      let audio = Data(base64Encoded: base64) else { continue }
                events.append(.audio(audio, itemID: nil))
            }
            if let text = (content["inputTranscription"] as? [String: Any])?["text"] as? String, !text.isEmpty {
                events.append(.userText(text, replacing: false))
            }
            if let text = (content["outputTranscription"] as? [String: Any])?["text"] as? String, !text.isEmpty {
                events.append(.assistantText(text))
            }
            if content["interrupted"] as? Bool == true {
                events.append(.interrupted)
            }
            // A thinking model may speak before its answer is ready. Such a remark ends
            // with IN_PROGRESS, the answer itself with IDLE.
            if content["turnComplete"] as? Bool == true, content["interactionStatus"] as? String != "IN_PROGRESS" {
                events.append(.turnComplete)
            }
        }
        if let update = json["sessionResumptionUpdate"] as? [String: Any],
           update["resumable"] as? Bool != false,
           let handle = update["newHandle"] as? String, !handle.isEmpty {
            events.append(.resumptionHandle(handle))
        }
        if json["goAway"] != nil {
            events.append(.goAway)
        }
        if let error = json["error"] as? [String: Any] {
            events.append(.error(error["message"] as? String ?? "Gemini reported an error."))
        }
        return events
    }
}

// MARK: - OpenAI Realtime

/// OpenAI's Realtime API (GA event names) over a WebSocket.
nonisolated struct OpenAIRealtimeWire: LiveWire {
    let inputSampleRate = 24_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = false

    /// Transcribes what the user says so it can be saved to the chat.
    static let transcriptionModel = "gpt-transcribe"

    func request(for config: LiveSessionConfig) -> URLRequest {
        var components = URLComponents(string: "wss://api.openai.com/v1/realtime")!
        components.queryItems = [URLQueryItem(name: "model", value: config.model)]
        var request = URLRequest(url: components.url!)
        request.setValue("Bearer \(config.apiKey)", forHTTPHeaderField: "Authorization")
        return request
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        let session: [String: Any] = [
            "type": "realtime",
            "model": config.model,
            "instructions": config.instructions,
            "output_modalities": ["audio"],
            "audio": [
                "input": [
                    "format": ["type": "audio/pcm", "rate": 24_000],
                    "turn_detection": ["type": "semantic_vad", "create_response": true, "interrupt_response": config.allowsInterruption],
                ],
                "output": [
                    "format": ["type": "audio/pcm", "rate": 24_000],
                    "voice": config.voice,
                ],
            ],
        ]
        // Transcription goes in its own update, so a transcription problem can't
        // reject the voice and turn-taking settings with it.
        let transcription: [String: Any] = [
            "type": "realtime",
            "audio": ["input": ["transcription": ["model": Self.transcriptionModel]]],
        ]
        return [
            LiveJSON.string(["type": "session.update", "session": session]),
            LiveJSON.string(["type": "session.update", "session": transcription]),
        ]
    }

    func audioMessage(_ pcm16: Data) -> String {
        LiveJSON.string(["type": "input_audio_buffer.append", "audio": pcm16.base64EncodedString()])
    }

    func textMessages(_ text: String, image: Data?) -> [String] {
        var content: [[String: Any]] = [["type": "input_text", "text": text]]
        if let image {
            content.append(["type": "input_image", "image_url": "data:image/jpeg;base64,\(image.base64EncodedString())"])
        }
        return [
            LiveJSON.string(["type": "conversation.item.create", "item": ["type": "message", "role": "user", "content": content]]),
            LiveJSON.string(["type": "response.create"]),
        ]
    }

    func imageMessages(_ jpeg: Data) -> [String] {
        let content: [[String: Any]] = [["type": "input_image", "image_url": "data:image/jpeg;base64,\(jpeg.base64EncodedString())"]]
        return [LiveJSON.string(["type": "conversation.item.create", "item": ["type": "message", "role": "user", "content": content]])]
    }

    func truncateMessage(itemID: String, audioEndMs: Int) -> String? {
        LiveJSON.string([
            "type": "conversation.item.truncate",
            "item_id": itemID,
            "content_index": 0,
            "audio_end_ms": max(0, audioEndMs),
        ])
    }

    func parse(_ message: String) -> [LiveEvent] {
        Self.parseRealtimeEvent(message)
    }

    static func parseRealtimeEvent(_ message: String) -> [LiveEvent] {
        LiveJSON.object(message).map(realtimeEvents) ?? []
    }

    /// Server events shared by OpenAI and the providers that follow its Realtime shape.
    /// Alternative names that any of them uses are accepted too.
    static func realtimeEvents(_ json: [String: Any]) -> [LiveEvent] {
        guard let type = json["type"] as? String else { return [] }
        switch type {
        case "response.output_audio.delta", "response.audio.delta":
            guard let base64 = json["delta"] as? String, let audio = Data(base64Encoded: base64) else { return [] }
            return [.audio(audio, itemID: json["item_id"] as? String)]
        case "response.output_audio_transcript.delta", "response.audio_transcript.delta",
             "response.output_text.delta", "response.text.delta":
            guard let delta = json["delta"] as? String, !delta.isEmpty else { return [] }
            return [.assistantText(delta)]
        case "conversation.item.input_audio_transcription.completed",
             "conversation.item.input_audio_transcription.updated":
            // Both carry the whole utterance (xAI's "updated" is cumulative).
            guard let transcript = json["transcript"] as? String, !transcript.isEmpty else { return [] }
            return [.userText(transcript, replacing: true)]
        case "input_audio_buffer.speech_started":
            return [.userSpeechStarted]
        case "response.done":
            return [.turnComplete]
        case "error":
            let error = json["error"] as? [String: Any]
            return [.error(error?["message"] as? String ?? "The provider reported an error.")]
        default:
            return []
        }
    }
}

// MARK: - xAI Grok Voice

/// xAI's Grok Voice Agent API, which follows the Realtime event shape.
nonisolated struct XAIVoiceWire: LiveWire {
    let inputSampleRate = 24_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = false

    func request(for config: LiveSessionConfig) -> URLRequest {
        var components = URLComponents(string: "wss://api.x.ai/v1/realtime")!
        components.queryItems = [URLQueryItem(name: "model", value: config.model)]
        var request = URLRequest(url: components.url!)
        request.setValue("Bearer \(config.apiKey)", forHTTPHeaderField: "Authorization")
        return request
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        let session: [String: Any] = [
            "voice": config.voice,
            "instructions": config.instructions,
            "turn_detection": ["type": "server_vad"],
            "audio": [
                "input": ["format": ["type": "audio/pcm", "rate": 24_000]],
                "output": ["format": ["type": "audio/pcm", "rate": 24_000]],
            ],
        ]
        return [LiveJSON.string(["type": "session.update", "session": session])]
    }

    func audioMessage(_ pcm16: Data) -> String {
        LiveJSON.string(["type": "input_audio_buffer.append", "audio": pcm16.base64EncodedString()])
    }

    /// xAI's voice API documents no image input, so text goes alone.
    func textMessages(_ text: String, image: Data?) -> [String] {
        let content: [[String: Any]] = [["type": "input_text", "text": text]]
        return [
            LiveJSON.string(["type": "conversation.item.create", "item": ["type": "message", "role": "user", "content": content]]),
            LiveJSON.string(["type": "response.create"]),
        ]
    }

    func imageMessages(_ jpeg: Data) -> [String] {
        []
    }

    func truncateMessage(itemID: String, audioEndMs: Int) -> String? {
        OpenAIRealtimeWire().truncateMessage(itemID: itemID, audioEndMs: audioEndMs)
    }

    func parse(_ message: String) -> [LiveEvent] {
        OpenAIRealtimeWire.parseRealtimeEvent(message)
    }
}

/// ElevenLabs negotiates the model, prompt and voice when minting the socket credential.
nonisolated struct ElevenRealtimeWire: LiveWire {
    private let realtime = OpenAIRealtimeWire()
    let inputSampleRate = 24_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true

    func credentialRequest(for config: LiveSessionConfig) -> URLRequest {
        var request = URLRequest(url: URL(string: "https://api.elevenlabs.io/v1/convai/realtime/client_secrets")!)
        request.httpMethod = "POST"
        request.setValue(config.apiKey, forHTTPHeaderField: "xi-api-key")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        var input: [String: Any] = [
            "format": ["type": "audio/pcm", "rate": 24000],
            "turn_detection": ["type": "semantic_vad", "eagerness": "medium", "interrupt_response": config.allowsInterruption],
        ]
        if let language = config.language {
            // Without it ElevenLabs expects English.
            input["transcription"] = ["language": ["zh-TW": "zh", "tl": "fil"][language] ?? language]
        }
        request.httpBody = Data(LiveJSON.string(["session": [
            "type": "realtime", "model": config.model, "instructions": config.instructions,
            "output_modalities": ["audio"],
            "audio": ["input": input, "output": ["format": ["type": "audio/pcm"], "voice": config.voice]],
            // Without it ElevenLabs hangs up after ten minutes.
            "max_duration_seconds": 3600,
        ]]).utf8)
        return request
    }

    func request(for config: LiveSessionConfig) -> URLRequest {
        URLRequest(url: URL(string: "wss://api.elevenlabs.io/v1/convai/realtime")!)
    }

    func authorizedRequest(for config: LiveSessionConfig, session: URLSession = .shared) async throws -> URLRequest {
        var (data, response) = try await session.data(for: credentialRequest(for: config))
        if config.language != nil, [400, 422].contains((response as? HTTPURLResponse)?.statusCode) {
            // ElevenLabs doesn't say which language codes it takes. One it refuses is left
            // out, since the instructions name the language as well.
            var config = config
            config.language = nil
            (data, response) = try await session.data(for: credentialRequest(for: config))
        }
        guard let http = response as? HTTPURLResponse else { throw LiveSocketError.unexpectedMessage }
        guard (200..<300).contains(http.statusCode) else { throw Self.refusal(statusCode: http.statusCode, body: data) }
        struct Secret: Decodable { let value: String }
        let secret = try JSONDecoder().decode(Secret.self, from: data)
        guard !secret.value.isEmpty else { throw LiveSocketError.unexpectedMessage }
        var request = request(for: config)
        request.setValue("realtime, openai-insecure-api-key.\(secret.value)", forHTTPHeaderField: "Sec-WebSocket-Protocol")
        return request
    }

    /// The voices come from ElevenLabs' Voice Library, which its API only opens to paid accounts.
    static var paidPlanNote: String {
        NSLocalizedString("ElevenLabs voices need a paid ElevenLabs plan. Free accounts can't use them in other apps.", comment: "ElevenLabs plan requirement")
    }

    /// How ElevenLabs may say that an account can't use a voice.
    private static let paidPlanCodes: Set = [
        "payment_required", "subscription_required", "feature_not_available", "voice_access_denied", "voice_not_found",
    ]

    /// Why ElevenLabs refused a session, from the explanation in its answer.
    static func refusal(statusCode: Int, body: Data) -> LiveSocketError {
        let detail = LiveJSON.object(String(decoding: body, as: UTF8.self))?["detail"] as? [String: Any]
        let code = detail?["code"] as? String ?? ""
        if paidPlanCodes.contains(code) || (statusCode == 402 && code != "insufficient_credits") {
            return .closed(paidPlanNote)
        }
        guard code != "invalid_api_key", let message = detail?["message"] as? String, !message.isEmpty else {
            return .refused(statusCode: statusCode)
        }
        return .closed(message)
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] { [] }
    func audioMessage(_ pcm16: Data) -> String { realtime.audioMessage(pcm16) }
    func textMessages(_ text: String, image: Data?) -> [String] { realtime.textMessages(text, image: nil) }
    func imageMessages(_ jpeg: Data) -> [String] { [] }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? {
        realtime.truncateMessage(itemID: itemID, audioEndMs: audioEndMs)
    }
    func parse(_ message: String) -> [LiveEvent] {
        let json = LiveJSON.object(message)
        if json?["type"] as? String == "session.created" { return [.ready] }
        if let code = (json?["error"] as? [String: Any])?["code"] as? String, Self.paidPlanCodes.contains(code) {
            return [.closed(Self.paidPlanNote)]
        }
        return realtime.parse(message)
    }
}

// MARK: - JSON helpers

nonisolated enum LiveJSON {
    static func string(_ object: [String: Any]) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: object) else { return "{}" }
        return String(decoding: data, as: UTF8.self)
    }

    static func object(_ text: String) -> [String: Any]? {
        guard let data = text.data(using: .utf8) else { return nil }
        return (try? JSONSerialization.jsonObject(with: data)) as? [String: Any]
    }
}
