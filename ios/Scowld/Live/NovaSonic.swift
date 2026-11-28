import Foundation
import AWSBedrockRuntime
import SmithyIdentity

/// A new wire per connection keeps the input stream's identifiers separate from concurrent previews.
nonisolated final class NovaWire: LiveWire, @unchecked Sendable {
    let inputSampleRate = 16_000.0
    let outputSampleRate = 24_000.0
    let waitsForSetupAcknowledgement = false
    private let prompt = UUID().uuidString
    private let input = UUID().uuidString
    // Only the serial receive loop accesses the following state.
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
    func parse(_ message: String) -> [LiveEvent] {
        guard let payload = LiveJSON.object(message)?["event"] as? [String: Any] else { return [] }
        if let start = payload["contentStart"] as? [String: Any], let id = start["contentName"] as? String, start["type"] as? String == "TEXT" {
            let meta = LiveJSON.object(start["additionalModelFields"] as? String ?? "")
            if meta?["generationStage"] as? String != "SPECULATIVE" { finalRoles[id] = start["role"] as? String }
        }
        if let audio = payload["audioOutput"] as? [String: Any], let b64 = audio["content"] as? String, let data = Data(base64Encoded: b64) { return [.audio(data, itemID: nil)] }
        if let text = payload["textOutput"] as? [String: Any], let id = text["contentName"] as? String, let value = text["content"] as? String {
            if finalRoles[id] == "USER" { return [.userText(value, replacing: false)] }
            if finalRoles[id] == "ASSISTANT" { return [.assistantText(value)] }
        }
        if let end = payload["contentEnd"] as? [String: Any], let id = end["contentName"] as? String {
            finalRoles.removeValue(forKey: id)
            if end["stopReason"] as? String == "INTERRUPTED" { return [.interrupted] }
        }
        if payload["completionEnd"] != nil { return [.turnComplete] }
        return []
    }
}

nonisolated final class NovaSocket: LiveSocket, @unchecked Sendable {
    private typealias Input = BedrockRuntimeClientTypes.InvokeModelWithBidirectionalStreamInput
    private let input: AsyncThrowingStream<Input, Error>.Continuation
    private var output: AsyncThrowingStream<String, Error>.Iterator
    private let run: Task<Void, Never>

    init(config: LiveSessionConfig) throws {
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
    func close() { input.finish(); run.cancel() }
}
