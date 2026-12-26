import Foundation
import AWSBedrockRuntime
import SmithyIdentity

/// A new wire per connection keeps the input stream's identifiers separate from concurrent previews.
nonisolated final class NovaWire: LiveWire, @unchecked Sendable {
    let inputSampleRate = 16_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = false
    let needsContinuousAudio = true
    private let prompt = UUID().uuidString
    private let input = UUID().uuidString
    // Only the serial receive loop accesses the following state.
    /// Who said the text blocks that are open, by their ID.
    private var finalRoles: [String: String] = [:]

    private func event(_ type: String, _ payload: [String: Any]) -> String {
        LiveJSON.string(["event": [type: payload]])
    }
    private func text(_ value: String, role: String) -> [String] {
        let id = UUID().uuidString
        let common: [String: Any] = ["promptName": prompt, "contentName": id]
        return [event("contentStart", common.merging(["type": "TEXT", "role": role, "interactive": role == "USER", "textInputConfiguration": ["mediaType": "text/plain"]] as [String: Any]) { _, b in b }),
                event("textInput", common.merging(["content": value]) { _, b in b }), event("contentEnd", common)]
    }
    func setupMessages(for config: LiveSessionConfig, resumptionHandle: String?) -> [String] {
        let format: [String: Any] = ["mediaType": "audio/lpcm", "sampleSizeBits": 16, "channelCount": 1, "audioType": "SPEECH", "encoding": "base64"]
        return [event("sessionStart", ["inferenceConfiguration": ["maxTokens": 1024]]),
                event("promptStart", ["promptName": prompt, "textOutputConfiguration": ["mediaType": "text/plain"], "audioOutputConfiguration": format.merging(["sampleRateHertz": 24000, "voiceId": config.voice]) { _, b in b }])]
            + text(config.instructions, role: "SYSTEM")
            + [event("contentStart", ["promptName": prompt, "contentName": input, "type": "AUDIO", "interactive": true, "role": "USER", "audioInputConfiguration": format.merging(["sampleRateHertz": 16000]) { _, b in b }])]
    }
    func audioMessage(_ pcm16: Data) -> String { event("audioInput", ["promptName": prompt, "contentName": input, "content": pcm16.base64EncodedString()]) }
    func textMessages(_ value: String, image: Data?) -> [String] { text(value, role: "USER") }
    func imageMessages(_ jpeg: Data) -> [String] { [] }
    func truncateMessage(itemID: String, audioEndMs: Int) -> String? { nil }

    /// What Bedrock wants to hear, in this order, before the connection closes.
    var closingMessages: [String] {
        [event("contentEnd", ["promptName": prompt, "contentName": input]), event("promptEnd", ["promptName": prompt]), event("sessionEnd", [:])]
    }

    /// Input blocks go by the `contentName` we give them, output blocks by Bedrock's `contentId`.
    func parse(_ message: String) -> [LiveEvent] {
        guard let payload = LiveJSON.object(message)?["event"] as? [String: Any] else { return [] }
        if let start = payload["contentStart"] as? [String: Any], let id = start["contentId"] as? String, start["type"] as? String == "TEXT" {
            // A reply's text comes twice: as planned, then as it was spoken. Only the latter is kept.
            let meta = LiveJSON.object(start["additionalModelFields"] as? String ?? "")
            if meta?["generationStage"] as? String != "SPECULATIVE" { finalRoles[id] = start["role"] as? String }
        }
        if let audio = payload["audioOutput"] as? [String: Any], let b64 = audio["content"] as? String, let data = Data(base64Encoded: b64) { return [.audio(data, itemID: nil)] }
        if let text = payload["textOutput"] as? [String: Any], let id = text["contentId"] as? String, let value = text["content"] as? String {
            // An interruption may also be announced as text.
            if value.range(of: #""interrupted"\s*:\s*true"#, options: .regularExpression) != nil { return [.interrupted, .turnComplete] }
            // Every sentence is a block of its own.
            if finalRoles[id] == "USER" { return [.userText(value + " ", replacing: false)] }
            if finalRoles[id] == "ASSISTANT" { return [.assistantText(value + " ")] }
        }
        if let end = payload["contentEnd"] as? [String: Any], let id = end["contentId"] as? String {
            let role = finalRoles.removeValue(forKey: id)
            switch end["stopReason"] as? String {
            case "INTERRUPTED": return [.interrupted, .turnComplete]
            // The audio may end the turn too, but the text of what was said only follows it.
            case "END_TURN" where role == "ASSISTANT": return [.turnComplete]
            default: return []
            }
        }
        // Bedrock is done with the whole conversation.
        if payload["completionEnd"] != nil { return [.turnComplete] }
        return []
    }
}

nonisolated final class NovaSocket: LiveSocket, @unchecked Sendable {
    private typealias Input = BedrockRuntimeClientTypes.InvokeModelWithBidirectionalStreamInput
    private let input: AsyncThrowingStream<Input, Error>.Continuation
    private var output: AsyncThrowingStream<String, Error>.Iterator
    private let run: Task<Void, Never>
    private let closingMessages: [String]

    init(config: LiveSessionConfig, closingMessages: [String]) throws {
        self.closingMessages = closingMessages
        let json = LiveJSON.object(config.apiKey) ?? [:]
        let credentials = json["Credentials"] as? [String: Any] ?? json
        guard let key = credentials["AccessKeyId"] as? String, let secret = credentials["SecretAccessKey"] as? String,
              let token = credentials["SessionToken"] as? String, !key.isEmpty, !secret.isEmpty, !token.isEmpty else {
            throw LiveSocketError.closed("Enter temporary AWS session credentials in Settings.")
        }
        let resolver = StaticAWSCredentialIdentityResolver(.init(accessKey: key, secret: secret, sessionToken: token))
        let settings = try BedrockRuntimeClient.BedrockRuntimeClientConfiguration(region: "us-east-1")
        settings.awsCredentialIdentityResolver = resolver
        let client = BedrockRuntimeClient(config: settings)
        let outgoing = AsyncThrowingStream<Input, Error>.makeStream(bufferingPolicy: .bufferingOldest(512))
        let incoming = AsyncThrowingStream<String, Error>.makeStream()
        input = outgoing.continuation
        output = incoming.stream.makeAsyncIterator()
        run = Task {
            defer { outgoing.continuation.finish(); incoming.continuation.finish() }
            do {
                let response = try await client.invokeModelWithBidirectionalStream(input: .init(body: outgoing.stream, modelId: config.model))
                guard let body = response.body else { throw LiveSocketError.unexpectedMessage }
                for try await event in body {
                    if case .chunk(let chunk) = event, let bytes = chunk.bytes {
                        incoming.continuation.yield(String(decoding: bytes, as: UTF8.self))
                    }
                }
            } catch { incoming.continuation.finish(throwing: LiveSocketError.closed("Bedrock ended the stream. Check your session credentials, region and model access.")) }
        }
    }
    func send(_ text: String) async throws {
        guard case .enqueued = input.yield(.chunk(.init(bytes: Data(text.utf8)))) else { throw LiveSocketError.closed("Bedrock audio stream closed or stalled.") }
    }
    func receive() async throws -> String {
        guard let text = try await output.next() else { throw LiveSocketError.closed("Bedrock session ended.") }
        return text
    }
    func close() {
        for message in closingMessages { input.yield(.chunk(.init(bytes: Data(message.utf8)))) }
        input.finish()
        // Bedrock ends the stream when it has read them. Don't wait for it forever.
        Task { [run] in
            try? await Task.sleep(for: .seconds(2))
            run.cancel()
        }
    }
}
