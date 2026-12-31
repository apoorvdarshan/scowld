import Foundation

nonisolated struct QwenWire: LiveWire {
    static let workspaceKey = "scowld.qwen.workspace"
    let workspace: String
    let inputSampleRate = 16_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true
    private let realtime = OpenAIRealtimeWire()

    func request(for config: LiveSessionConfig) throws -> URLRequest {
        try Self.request(workspace: workspace, path: "/api-ws/v1/realtime", for: config)
    }

    /// Every Alibaba model answers at the host of the user's own workspace.
    static func request(workspace: String, path: String, for config: LiveSessionConfig) throws -> URLRequest {
        let id = workspace.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard id.range(of: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$", options: .regularExpression) != nil else {
            throw LiveSocketError.closed("Enter your Singapore Model Studio workspace ID in Settings.")
        }
        var url = URLComponents()
        url.scheme = "wss"
        url.host = "\(id).ap-southeast-1.maas.aliyuncs.com"
        url.path = path
        url.queryItems = [.init(name: "model", value: config.model)]
        guard let endpoint = url.url else { throw LiveSocketError.unexpectedMessage }
        var request = URLRequest(url: endpoint)
        request.setValue("Bearer \(config.apiKey)", forHTTPHeaderField: "Authorization")
        return request
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        [LiveJSON.string(["type": "session.update", "session": ["modalities": ["text", "audio"], "audio": ["output": ["voice": config.voice]],
            "instructions": config.instructions, "input_audio_transcription": ["model": "qwen3-asr-flash-realtime"],
            "turn_detection": ["type": "server_vad"]]])]
    }
    func audioMessage(_ pcm16: Data) -> String { realtime.audioMessage(pcm16) }
    func imageMessages(_ jpeg: Data) -> [String] {
        guard jpeg.count <= 190_000 else { return [] }
        return [LiveJSON.string(["type": "input_image_buffer.append", "image": jpeg.base64EncodedString()])]
    }
    func textMessages(_ text: String, image: Data?) -> [String] {
        [LiveJSON.string(["type": "response.create", "response": ["instructions": text]])]
    }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { nil }
    func parse(_ message: String) -> [LiveEvent] {
        if LiveJSON.object(message)?["type"] as? String == "session.updated" { return [.ready] }
        return realtime.parse(message)
    }
}

/// Alibaba's Qwen Audio Live, which listens while it speaks. It shares its workspace and key
/// with Qwen Realtime but has its own events and voices, and it takes no images.
nonisolated final class QwenLiveWire: LiveWire, @unchecked Sendable {
    let workspace: String
    let inputSampleRate = 16_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true
    let needsContinuousAudio = true
    let reportsTurns = false
    // Only the serial receive loop accesses it.
    private var lastError: String?

    init(workspace: String) {
        self.workspace = workspace
    }

    func request(for config: LiveSessionConfig) throws -> URLRequest {
        try QwenWire.request(workspace: workspace, path: "/api-ws/v1/live", for: config)
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        // Without delegation the model answers everything itself, and only Scowld's
        // instructions shape the character.
        [event("session.update", ["session": [
            "modalities": ["text", "audio"], "voice": config.voice, "instructions": config.instructions,
            "delegation": ["type": "none"],
        ]])]
    }

    func audioMessage(_ pcm16: Data) -> String {
        LiveJSON.string(["type": "session.input_audio.append", "audio": pcm16.base64EncodedString()])
    }

    func textMessages(_ text: String, image: Data?) -> [String] {
        [event("session.item.create", ["item": [
            "type": "message", "role": "user", "content": [["type": "input_text", "text": text]],
        ]])]
    }

    func imageMessages(_ jpeg: Data) -> [String] { [] }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { nil }

    func parse(_ message: String) -> [LiveEvent] {
        guard let json = LiveJSON.object(message) else { return [] }
        let delta = json["delta"] as? String ?? ""
        switch json["type"] as? String {
        case "session.updated": return [.ready]
        case "session.output_audio.delta":
            guard let pcm = Data(base64Encoded: delta), !pcm.isEmpty else { return [] }
            return [.audio(pcm, itemID: nil)]
        case "session.input_transcript.delta": return [.userText(delta, replacing: false)]
        case "session.output_transcript.delta": return [.assistantText(delta)]
        case "error":
            guard let reason = (json["error"] as? [String: Any])?["message"] as? String else { return [] }
            lastError = reason
            return [.error(reason)]
        case "session.closed":
            switch json["reason"] as? String {
            case "content": return [.closed(AIProvider.qwenLive.safetyNote)]
            case "error": return [.closed(lastError)]
            default: return [.closed(nil)]
            }
        default: return []
        }
    }

    private func event(_ type: String, _ fields: [String: Any]) -> String {
        LiveJSON.string(fields.merging(["type": type, "event_id": UUID().uuidString]) { _, new in new })
    }
}

nonisolated private extension AIProvider {
    /// Shown when the provider's safety checks step in.
    var safetyNote: String {
        String.localizedStringWithFormat(
            NSLocalizedString("%@ blocked part of the conversation for safety reasons.", comment: "A provider's safety checks stepped in"),
            shortName
        )
    }
}

nonisolated struct GPTLiveWire: LiveWire {
    static let delegationKey = "scowld.gptLive.responsesDelegation"
    var delegatesReasoning = false
    let inputSampleRate = 24_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true
    let needsContinuousAudio = true
    let reportsTurns = false
    func request(for config: LiveSessionConfig) -> URLRequest {
        var request = URLRequest(url: URL(string: "wss://api.openai.com/v1/live/sessions")!)
        request.setValue("Bearer \(config.apiKey)", forHTTPHeaderField: "Authorization")
        return request
    }
    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        var session: [String: Any] = [
            "model": config.model, "store": false, "instructions": config.instructions,
            "audio": ["format": ["type": "audio/pcm", "rate": 24000], "output": ["voice": config.voice]]
        ]
        if delegatesReasoning {
            session["delegation"] = ["type": "responses", "responses": ["model": "gpt-6-luna", "tools": []]]
        }
        return [LiveJSON.string(["type": "session.start", "event_id": UUID().uuidString, "session": session])]

    }
    func audioMessage(_ pcm16: Data) -> String {
        LiveJSON.string(["type": "session.input_audio.append", "audio": pcm16.base64EncodedString()])
    }
    func textMessages(_ text: String, image: Data?) -> [String] {
        [LiveJSON.string(["type": "session.instructions.append", "event_id": UUID().uuidString, "delegation_id": NSNull(), "content": text])]
    }
    func imageMessages(_ jpeg: Data) -> [String] { [] }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { nil }
    func parse(_ message: String) -> [LiveEvent] {
        guard let json = LiveJSON.object(message) else { return [] }
        let delta = json["delta"] as? String ?? ""
        switch json["type"] as? String {
        case "session.started": return [.ready]
        case "session.output_audio.delta":
            guard let pcm = Data(base64Encoded: delta), !pcm.isEmpty else { return [] }
            return [.audio(pcm, itemID: nil)]
        case "session.input_transcript.delta": return [.userText(delta, replacing: false)]
        case "session.output_transcript.delta": return [.assistantText(delta)]
        case "error": return OpenAIRealtimeWire.parseRealtimeEvent(message)
        case "session.closed": return [.closed(json["reason"] as? String == "content" ? AIProvider.openaiLive.safetyNote : nil)]
        default: return []
        }
    }
}

/// Meta's Muse Realtime Voice. The events carry OpenAI's names, each in an envelope, and
/// the first message holds the key and all settings, which can't change afterwards.
nonisolated final class MetaVoiceWire: LiveWire, @unchecked Sendable {
    let inputSampleRate = 24_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = true
    let needsContinuousAudio = true
    // Only the serial receive loop accesses the following state.
    private var isCreated = false
    private var isReplyCutOff = false

    private func event(_ type: String, _ fields: [String: Any] = [:]) -> String {
        LiveJSON.string(["event_id": UUID().uuidString, "type": type, "message": fields.merging(["type": type]) { _, type in type }])
    }

    func request(for config: LiveSessionConfig) -> URLRequest {
        URLRequest(url: URL(string: "wss://api.meta.ai/v1/voice/realtime")!)
    }

    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        let format: [String: Any] = ["type": "audio/pcm", "rate": 24_000]
        return [LiveJSON.string([
            "model": config.model,
            "authorization": ["access_token": config.apiKey],
            "session": [
                "instructions": config.instructions,
                "audio": [
                    "input": [
                        "format": format,
                        "turn_detection": ["create_response": true, "vad_settings": ["type": "native_vad", "endpointing_delay_ms": 600]],
                    ],
                    "output": ["format": format, "voice": config.voice],
                ],
            ],
        ])]
    }

    func audioMessage(_ pcm16: Data) -> String {
        event("input_audio_buffer.append", ["audio": pcm16.base64EncodedString()])
    }

    /// Meta takes no text from the user, only instructions on what to say next.
    func textMessages(_ text: String, image: Data?) -> [String] {
        let item: [String: Any] = ["type": "instruction", "role": "developer", "content": [["type": "input_text", "text": text]]]
        return [event("conversation.item.create", ["item": item]), event("response.create")]
    }

    func imageMessages(_ jpeg: Data) -> [String] { [] }

    /// Meta works out by itself how much of a reply was heard.
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { nil }

    func parse(_ message: String) -> [LiveEvent] {
        guard let envelope = LiveJSON.object(message), let type = envelope["type"] as? String else { return [] }
        let event = envelope["message"] as? [String: Any] ?? [:]
        switch type {
        case "session.created":
            isCreated = true
            return [.ready]
        case "response.created":
            isReplyCutOff = false
            return []
        case "input_audio_buffer.speech_started":
            isReplyCutOff = true
        case "response.output_audio.delta", "response.output_audio_transcript.delta":
            // The rest of a reply that the user spoke over is still on its way.
            if isReplyCutOff { return [] }
        case "safety_violation":
            return [.error(AIProvider.meta.safetyNote)]
        case "error":
            let error = event["error"] as? [String: Any]
            if let reason = error?["message"] as? String, !isCreated || error?["type"] as? String == "rate_limit_error" {
                // Meta hangs up after these, without repeating the reason.
                return [.closed(reason)]
            }
        default:
            break
        }
        return OpenAIRealtimeWire.realtimeEvents(event)
    }
}
