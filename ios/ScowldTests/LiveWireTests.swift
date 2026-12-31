import XCTest
@testable import Scowld

/// How each provider's live session is framed on the wire. Pure message building
/// and parsing; nothing connects.
final class LiveWireTests: XCTestCase {
    private func config(_ provider: AIProvider, model: String? = nil, voice: String? = nil) -> LiveSessionConfig {
        LiveSessionConfig(
            provider: provider,
            model: model ?? provider.defaultModel,
            voice: voice ?? provider.defaultVoice,
            apiKey: "test-key",
            instructions: "Be Bella."
        )
    }

    func testElevenReasoningModelIsNegotiatedWithTheVoiceBeforeConnecting() throws {
        let wire = ElevenRealtimeWire()
        let config = config(.elevenlabs, model: "eleven_realtime_v1_max")
        let request = wire.credentialRequest(for: config)
        XCTAssertEqual(request.value(forHTTPHeaderField: "xi-api-key"), config.apiKey)
        let body = try XCTUnwrap(request.httpBody)
        let json = try XCTUnwrap(JSONSerialization.jsonObject(with: body) as? [String: Any])
        let session = try XCTUnwrap(json["session"] as? [String: Any])
        XCTAssertEqual(session["model"] as? String, config.model)
        XCTAssertEqual(session["instructions"] as? String, config.instructions)
        let audio = try XCTUnwrap(session["audio"] as? [String: Any])
        XCTAssertEqual((audio["output"] as? [String: Any])?["voice"] as? String, config.voice)
        XCTAssertEqual(wire.parse(#"{"type":"session.created"}"#), [.ready])
        XCTAssertEqual(wire.parse(#"{"type":"response.audio.delta","delta":"AQI="}"#), [.audio(Data([1, 2]), itemID: nil)])
        XCTAssertTrue(wire.imageMessages(Data([1])).isEmpty)
        XCTAssertNil(wire.request(for: config).value(forHTTPHeaderField: "xi-api-key"))
    }

    func testAdditionalProvidersRespectTheirTransportAndCameraCapabilities() throws {
        let qwen = QwenWire(workspace: "test-workspace")
        let qwenRequest = try qwen.request(for: config(.qwen))
        XCTAssertEqual(qwenRequest.url?.host, "test-workspace.ap-southeast-1.maas.aliyuncs.com")
        XCTAssertEqual(qwenRequest.value(forHTTPHeaderField: "Authorization"), "Bearer test-key")
        XCTAssertThrowsError(try QwenWire(workspace: "example.com/").request(for: config(.qwen)))
        XCTAssertEqual(qwen.parse(#"{"type":"session.updated"}"#), [.ready])
        XCTAssertEqual(qwen.imageMessages(Data([1])).count, 1)
        for provider: AIProvider in [.nova, .local, .openaiLive, .elevenlabs, .meta] {
            XCTAssertEqual(provider.cameraSupport, .unsupported)
            XCTAssertTrue(provider.wire.imageMessages(Data([1])).isEmpty)
        }
        let live = GPTLiveWire()
        XCTAssertEqual(live.request(for: config(.openaiLive)).url?.path, "/v1/live/sessions")
        XCTAssertEqual(live.parse(#"{"type":"session.output_audio.delta","delta":"AQI="}"#), [.audio(Data([1, 2]), itemID: nil)])
    }

    // MARK: ElevenLabs

    func testElevenLabsExpectsTheChosenLanguageAndLongConversations() throws {
        func session(language: String? = nil, allowsInterruption: Bool = true) throws -> [String: Any] {
            var config = config(.elevenlabs)
            config.language = language
            config.allowsInterruption = allowsInterruption
            let body = try XCTUnwrap(ElevenRealtimeWire().credentialRequest(for: config).httpBody)
            return try XCTUnwrap(try json(String(decoding: body, as: UTF8.self))["session"] as? [String: Any])
        }
        func interrupts(_ session: [String: Any]) -> Bool? {
            let input = (session["audio"] as? [String: Any])?["input"] as? [String: Any]
            return (input?["turn_detection"] as? [String: Any])?["interrupt_response"] as? Bool
        }
        XCTAssertEqual(try session()["max_duration_seconds"] as? Int, 3600, "ElevenLabs' own limit is ten minutes")
        XCTAssertEqual(try interrupts(session()), true)
        XCTAssertEqual(try interrupts(session(allowsInterruption: false)), false)

        XCTAssertNil(elevenLanguage(in: try session()))
        XCTAssertEqual(elevenLanguage(in: try session(language: "de")), "de")
        // ElevenLabs has its own codes for these two.
        XCTAssertEqual(elevenLanguage(in: try session(language: "zh-TW")), "zh")
        XCTAssertEqual(elevenLanguage(in: try session(language: "tl")), "fil")
    }

    func testElevenLabsConnectsWithoutALanguageItRefuses() async throws {
        StubURLProtocol.install { _ in
            StubURLProtocol.requests.count == 1
                ? .json(["detail": ["code": "invalid_parameters", "message": "Unknown language"]], status: 422)
                : .json(["value": "secret"])
        }
        addTeardownBlock { StubURLProtocol.uninstall() }
        var config = config(.elevenlabs)
        config.language = "th"
        let request = try await ElevenRealtimeWire().authorizedRequest(for: config)

        XCTAssertEqual(request.url?.absoluteString, "wss://api.elevenlabs.io/v1/convai/realtime")
        XCTAssertEqual(request.value(forHTTPHeaderField: "Sec-WebSocket-Protocol"), "realtime, openai-insecure-api-key.secret")
        let sessions = StubURLProtocol.requests.compactMap { $0.json["session"] as? [String: Any] }
        XCTAssertEqual(sessions.map(elevenLanguage), ["th", nil])
    }

    /// ElevenLabs only opens its Voice Library, where the voices come from, to paid accounts.
    func testElevenLabsSaysWhenAPaidPlanIsNeeded() async throws {
        func refusal(_ status: Int, _ body: String) -> String? {
            ElevenRealtimeWire.refusal(statusCode: status, body: Data(body.utf8)).errorDescription
        }
        let paidPlan = "ElevenLabs voices need a paid ElevenLabs plan. Free accounts can't use them in other apps."
        XCTAssertEqual(refusal(402, "{}"), paidPlan)
        for code in ["payment_required", "subscription_required", "feature_not_available", "voice_access_denied", "voice_not_found"] {
            XCTAssertEqual(refusal(403, #"{"detail":{"code":"\#(code)","message":"No"}}"#), paidPlan, code)
        }
        XCTAssertEqual(ElevenRealtimeWire().parse(#"{"type":"error","error":{"code":"voice_access_denied","message":"No"}}"#), [.closed(paidPlan)])

        // Anything else keeps its own explanation.
        XCTAssertEqual(refusal(402, #"{"detail":{"code":"insufficient_credits","message":"You are out of credits."}}"#), "You are out of credits.")
        XCTAssertEqual(refusal(401, #"{"detail":{"code":"invalid_api_key","message":"Invalid API key"}}"#), "The provider rejected the API key (HTTP 401). Check it in Settings.")
        XCTAssertEqual(refusal(500, "Oops"), "The provider refused the connection (HTTP 500).")
        XCTAssertEqual(ElevenRealtimeWire().parse(#"{"type":"error","error":{"message":"Busy"}}"#), [.error("Busy")])

        StubURLProtocol.install { _ in .json(["detail": ["code": "subscription_required", "message": "No"]], status: 403) }
        addTeardownBlock { StubURLProtocol.uninstall() }
        do {
            _ = try await ElevenRealtimeWire().authorizedRequest(for: config(.elevenlabs))
            XCTFail("A refused session doesn't connect")
        } catch {
            XCTAssertEqual(error.localizedDescription, paidPlan)
        }
    }

    private func elevenLanguage(in session: [String: Any]) -> String? {
        let input = (session["audio"] as? [String: Any])?["input"] as? [String: Any]
        return (input?["transcription"] as? [String: Any])?["language"] as? String
    }

    // MARK: Qwen and GPT-Live

    func testQwenGetsTheVoiceWhereAlibabaDocumentsIt() throws {
        let message = try XCTUnwrap(QwenWire(workspace: "w").setupMessages(for: config(.qwen, voice: "Aiden"), resumptionHandle: nil).first)
        let session = try XCTUnwrap(try json(message)["session"] as? [String: Any])
        XCTAssertEqual(((session["audio"] as? [String: Any])?["output"] as? [String: Any])?["voice"] as? String, "Aiden")
        XCTAssertNil(session["voice"], "The field of earlier versions")
    }

    func testGPTLiveDelegatesOnlyWhenAskedAndExplainsASafetyStop() throws {
        func delegation(_ wire: GPTLiveWire) throws -> [String: Any]? {
            let message = try XCTUnwrap(wire.setupMessages(for: config(.openaiLive), resumptionHandle: nil).first)
            return (try json(message)["session"] as? [String: Any])?["delegation"] as? [String: Any]
        }
        XCTAssertNil(try delegation(GPTLiveWire()))
        let responses = try delegation(GPTLiveWire(delegatesReasoning: true))?["responses"] as? [String: Any]
        XCTAssertEqual(responses?["model"] as? String, "gpt-6-luna")

        let wire = GPTLiveWire()
        XCTAssertEqual(wire.parse(#"{"type":"session.closed","reason":"expired"}"#), [.closed(nil)])
        XCTAssertEqual(
            wire.parse(#"{"type":"session.closed","reason":"content"}"#),
            [.closed("OpenAI Live blocked part of the conversation for safety reasons.")]
        )
    }

    // MARK: Nova Sonic

    /// The events have the shape Amazon documents: `contentId` ties a block together.
    func testNovaKeepsWhatWasSpokenAndEndsTheTurnAfterIt() {
        func start(_ id: String, role: String, stage: String) -> String {
            LiveJSON.string(["event": ["contentStart": [
                "contentId": id, "type": "TEXT", "role": role,
                "additionalModelFields": LiveJSON.string(["generationStage": stage]),
            ]]])
        }
        func text(_ id: String, _ content: String) -> String {
            LiveJSON.string(["event": ["textOutput": ["contentId": id, "content": content]]])
        }
        func end(_ id: String, _ stopReason: String, type: String = "TEXT") -> String {
            LiveJSON.string(["event": ["contentEnd": ["contentId": id, "stopReason": stopReason, "type": type]]])
        }
        let wire = NovaWire()

        XCTAssertEqual(wire.parse(start("user", role: "USER", stage: "FINAL")), [])
        XCTAssertEqual(wire.parse(text("user", "How are you?")), [.userText("How are you? ", replacing: false)])
        XCTAssertEqual(wire.parse(end("user", "END_TURN")), [], "The user's turn ended, not the companion's")

        XCTAssertEqual(wire.parse(start("plan", role: "ASSISTANT", stage: "SPECULATIVE")), [])
        XCTAssertEqual(wire.parse(text("plan", "I'm fine. And you?")), [], "Only what it means to say")
        XCTAssertEqual(wire.parse(end("plan", "END_TURN")), [])
        XCTAssertEqual(
            wire.parse(LiveJSON.string(["event": ["audioOutput": ["contentId": "audio", "content": Data([1, 2]).base64EncodedString()]]])),
            [.audio(Data([1, 2]), itemID: nil)]
        )
        XCTAssertEqual(wire.parse(end("audio", "END_TURN", type: "AUDIO")), [], "The text of what was said is still to come")

        XCTAssertEqual(wire.parse(start("said1", role: "ASSISTANT", stage: "FINAL")), [])
        XCTAssertEqual(wire.parse(text("said1", "I'm fine.")), [.assistantText("I'm fine. ")])
        XCTAssertEqual(wire.parse(end("said1", "PARTIAL_TURN")), [])
        XCTAssertEqual(wire.parse(start("said2", role: "ASSISTANT", stage: "FINAL")), [])
        XCTAssertEqual(wire.parse(text("said2", "And you?")), [.assistantText("And you? ")])
        XCTAssertEqual(wire.parse(end("said2", "END_TURN")), [.turnComplete])

        XCTAssertEqual(wire.parse(end("cut", "INTERRUPTED")), [.interrupted, .turnComplete])
        for marker in [#"{ "interrupted" : true }"#, #"{"interrupted":true}"#, #"Well, { "interrupted" : true } so"#] {
            XCTAssertEqual(wire.parse(text("cut", marker)), [.interrupted, .turnComplete], marker)
        }
        XCTAssertEqual(wire.parse(#"{"event":{"completionEnd":{}}}"#), [.turnComplete])
    }

    func testNovaClosesWhatTheSetupOpened() throws {
        func events(_ messages: [String]) throws -> [[String: Any]] {
            try messages.map { try XCTUnwrap(try json($0)["event"] as? [String: Any]) }
        }
        let wire = NovaWire()
        let microphone = try XCTUnwrap(try events(wire.setupMessages(for: config(.nova), resumptionHandle: nil)).last?["contentStart"] as? [String: Any])
        let closing = try events(wire.closingMessages)
        XCTAssertEqual(closing.map { $0.keys.first }, ["contentEnd", "promptEnd", "sessionEnd"])
        let block = closing[0]["contentEnd"] as? [String: Any]
        XCTAssertNotNil(microphone["contentName"])
        XCTAssertEqual(block?["contentName"] as? String, microphone["contentName"] as? String)
        XCTAssertEqual(block?["promptName"] as? String, microphone["promptName"] as? String)
        XCTAssertEqual((closing[1]["promptEnd"] as? [String: Any])?["promptName"] as? String, microphone["promptName"] as? String)
    }

    // MARK: Meta

    /// An event in Meta's envelope.
    private func meta(_ type: String, _ fields: [String: Any] = [:]) -> String {
        LiveJSON.string(["event_id": "evt-1", "type": type, "message": fields.merging(["type": type]) { _, type in type }])
    }

    func testMetaSendsTheKeyAndAllSettingsInTheFirstMessage() throws {
        let wire = MetaVoiceWire()
        let request = wire.request(for: config(.meta))
        XCTAssertEqual(request.url?.absoluteString, "wss://api.meta.ai/v1/voice/realtime")
        XCTAssertNil(request.value(forHTTPHeaderField: "Authorization"))
        XCTAssertTrue(wire.waitsForSetupAcknowledgement)
        XCTAssertTrue(wire.needsContinuousAudio)

        let messages = wire.setupMessages(for: config(.meta, voice: "autumn"), resumptionHandle: nil)
        XCTAssertEqual(messages.count, 1)
        let setup = try json(messages[0])
        XCTAssertEqual(setup["model"] as? String, "muse-realtime-voice-1.0")
        XCTAssertEqual((setup["authorization"] as? [String: Any])?["access_token"] as? String, "test-key")
        let session = try XCTUnwrap(setup["session"] as? [String: Any])
        XCTAssertEqual(session["instructions"] as? String, "Be Bella.")
        let audio = try XCTUnwrap(session["audio"] as? [String: Any])
        let input = try XCTUnwrap(audio["input"] as? [String: Any])
        let output = try XCTUnwrap(audio["output"] as? [String: Any])
        for format in [input["format"], output["format"]] {
            XCTAssertEqual((format as? [String: Any])?["type"] as? String, "audio/pcm")
            XCTAssertEqual((format as? [String: Any])?["rate"] as? Int, 24_000)
        }
        let turns = try XCTUnwrap(input["turn_detection"] as? [String: Any])
        XCTAssertEqual(turns["create_response"] as? Bool, true)
        XCTAssertEqual((turns["vad_settings"] as? [String: Any])?["type"] as? String, "native_vad")
        XCTAssertEqual(output["voice"] as? String, "autumn")
    }

    func testMetaPutsEveryEventInAnEnvelope() throws {
        let wire = MetaVoiceWire()
        let append = try json(wire.audioMessage(Data([1, 2])))
        XCTAssertNotNil(append["event_id"] as? String)
        XCTAssertEqual(append["type"] as? String, "input_audio_buffer.append")
        let message = append["message"] as? [String: Any]
        XCTAssertEqual(message?["type"] as? String, "input_audio_buffer.append")
        XCTAssertEqual(message?["audio"] as? String, Data([1, 2]).base64EncodedString())

        let text = try wire.textMessages("Say hi", image: Data([1])).map { try json($0) }
        XCTAssertEqual(text.map { $0["type"] as? String }, ["conversation.item.create", "response.create"])
        let item = (text[0]["message"] as? [String: Any])?["item"] as? [String: Any]
        XCTAssertEqual(item?["type"] as? String, "instruction")
        XCTAssertEqual(item?["role"] as? String, "developer")
        let content = item?["content"] as? [[String: Any]]
        XCTAssertEqual(content?.count, 1, "The camera frame is left out")
        XCTAssertEqual(content?.first?["text"] as? String, "Say hi")

        XCTAssertTrue(wire.imageMessages(Data([1])).isEmpty)
        XCTAssertNil(wire.truncateMessage(itemID: "x", audioEndMs: 1), "Meta trims an interrupted reply itself")
    }

    func testMetaDropsTheRestOfAReplyTheUserSpokeOver() {
        let wire = MetaVoiceWire()
        let audio = Data([1, 2, 3, 4])
        let sound = meta("response.output_audio.delta", ["item_id": "item_1", "delta": audio.base64EncodedString()])
        let words = meta("response.output_audio_transcript.delta", ["delta": "Hi"])

        XCTAssertEqual(wire.parse(meta("session.created")), [.ready])
        XCTAssertEqual(wire.parse(meta("input_audio_buffer.speech_started")), [.userSpeechStarted])
        XCTAssertEqual(
            wire.parse(meta("conversation.item.input_audio_transcription.completed", ["transcript": "Hello there"])),
            [.userText("Hello there", replacing: true)]
        )
        XCTAssertEqual(wire.parse(meta("response.created")), [])
        XCTAssertEqual(wire.parse(sound), [.audio(audio, itemID: "item_1")])
        XCTAssertEqual(wire.parse(words), [.assistantText("Hi")])

        XCTAssertEqual(wire.parse(meta("input_audio_buffer.speech_started")), [.userSpeechStarted])
        XCTAssertEqual(wire.parse(sound), [])
        XCTAssertEqual(wire.parse(words), [])
        XCTAssertEqual(wire.parse(meta("response.done", ["response": ["status": "cancelled"]])), [.turnComplete])

        XCTAssertEqual(wire.parse(meta("response.created")), [])
        XCTAssertEqual(wire.parse(sound), [.audio(audio, itemID: "item_1")], "The next reply is heard")
        XCTAssertEqual(wire.parse(meta("something.new")), [])
        XCTAssertEqual(wire.parse("[]"), [])
    }

    func testMetaExplainsWhyItHangsUp() {
        func error(_ type: String, _ message: String) -> String {
            meta("error", ["error": ["type": type, "message": message]])
        }
        let wire = MetaVoiceWire()
        XCTAssertEqual(wire.parse(error("invalid_request_error", "Invalid key")), [.closed("Invalid key")], "Without a session, an error ends it")
        XCTAssertEqual(wire.parse(meta("session.created")), [.ready])
        XCTAssertEqual(wire.parse(error("invalid_request_error", "Too long")), [.error("Too long")], "A refused event leaves the session open")
        XCTAssertEqual(wire.parse(error("rate_limit_error", "Too many sessions")), [.closed("Too many sessions")])
        XCTAssertEqual(
            wire.parse(meta("safety_violation", ["violation_type": "PROMPT"])),
            [.error("Meta blocked part of the conversation for safety reasons.")]
        )
    }

    private func json(_ message: String) throws -> [String: Any] {
        try XCTUnwrap(LiveJSON.object(message))
    }

    /// The message re-encoded with sorted keys, so equal messages compare equal.
    /// JSONSerialization writes a dictionary's keys in the dictionary's own order,
    /// and two dictionaries built separately with the same keys can order them
    /// differently, so the same message can come out as different strings.
    private func canonical(_ message: String) throws -> String {
        let object = try JSONSerialization.jsonObject(with: Data(message.utf8))
        let data = try JSONSerialization.data(withJSONObject: object, options: [.sortedKeys])
        return String(decoding: data, as: UTF8.self)
    }

    // MARK: Gemini

    func testPremiumGoesThroughScowldAndReadsItsNotices() throws {
        let wire = ScowldPremiumWire()
        let premium = LiveSessionConfig(provider: .gemini, model: "gemini-live-1", voice: "Leda", apiKey: "$RCAnonymousID:abc", instructions: "Hi")
        let request = wire.request(for: premium)
        XCTAssertEqual(request.url?.absoluteString, "wss://scowld.xyz/api/live")
        XCTAssertEqual(request.value(forHTTPHeaderField: "X-Scowld-User"), "$RCAnonymousID:abc")
        XCTAssertNil(request.value(forHTTPHeaderField: "x-goog-api-key"))
        XCTAssertEqual(
            try wire.setupMessages(for: premium, resumptionHandle: nil).map(canonical),
            try GeminiLiveWire().setupMessages(for: premium, resumptionHandle: nil).map(canonical)
        )
        XCTAssertEqual(wire.inputSampleRate, 16_000)
        XCTAssertNil(wire.truncateMessage(itemID: "i", audioEndMs: 10))

        XCTAssertEqual(wire.parse(#"{"scowld":{"event":"out_of_minutes"}}"#), [.premiumOutOfMinutes])
        XCTAssertEqual(wire.parse(#"{"scowld":{"event":"unavailable"}}"#), [.premiumUnavailable])
        XCTAssertEqual(wire.parse(#"{"scowld":{"event":"something_new"}}"#), [])
        XCTAssertEqual(wire.parse(#"{"setupComplete":{}}"#), [.ready], "Gemini's own messages pass through")
    }

    func testGeminiRequestAndSetup() throws {
        let wire = GeminiLiveWire()
        let request = wire.request(for: config(.gemini))
        XCTAssertEqual(request.url?.scheme, "wss")
        XCTAssertEqual(request.url?.host(), "generativelanguage.googleapis.com")
        XCTAssertEqual(request.value(forHTTPHeaderField: "x-goog-api-key"), "test-key")
        XCTAssertNil(request.url?.query, "The key never goes in the URL")
        XCTAssertEqual(wire.inputSampleRate, 16_000)
        XCTAssertEqual(wire.outputSampleRate, 24_000)
        XCTAssertTrue(wire.waitsForSetupAcknowledgement)

        let messages = wire.setupMessages(for: config(.gemini, voice: "Aoede"), resumptionHandle: nil)
        XCTAssertEqual(messages.count, 1)
        let setup = try XCTUnwrap(try json(messages[0])["setup"] as? [String: Any])
        XCTAssertEqual(setup["model"] as? String, "models/gemini-live-1")
        let generation = try XCTUnwrap(setup["generationConfig"] as? [String: Any])
        XCTAssertEqual(generation["responseModalities"] as? [String], ["AUDIO"])
        let voice = ((generation["speechConfig"] as? [String: Any])?["voiceConfig"] as? [String: Any])?["prebuiltVoiceConfig"] as? [String: Any]
        XCTAssertEqual(voice?["voiceName"] as? String, "Aoede")
        let instruction = (setup["systemInstruction"] as? [String: Any])?["parts"] as? [[String: Any]]
        XCTAssertEqual(instruction?.first?["text"] as? String, "Be Bella.")
        XCTAssertNotNil(setup["inputAudioTranscription"])
        XCTAssertNotNil(setup["outputAudioTranscription"])
        XCTAssertNotNil((setup["contextWindowCompression"] as? [String: Any])?["slidingWindow"])
        XCTAssertEqual((setup["sessionResumption"] as? [String: Any])?.isEmpty, true)

        let resumed = try json(wire.setupMessages(for: config(.gemini, model: "models/custom-live"), resumptionHandle: "handle-1")[0])
        let resumedSetup = try XCTUnwrap(resumed["setup"] as? [String: Any])
        XCTAssertEqual(resumedSetup["model"] as? String, "models/custom-live")
        XCTAssertEqual((resumedSetup["sessionResumption"] as? [String: Any])?["handle"] as? String, "handle-1")
    }

    func testGeminiThinksOnlyWhenAskedAndWhereTheModelCan() throws {
        func thinking(_ thinks: Bool, _ model: String) throws -> [String: Any]? {
            let message = GeminiLiveWire(thinks: thinks).setupMessages(for: config(.gemini, model: model), resumptionHandle: nil)[0]
            let setup = try XCTUnwrap(try json(message)["setup"] as? [String: Any])
            return try XCTUnwrap(setup["generationConfig"] as? [String: Any])["thinkingConfig"] as? [String: Any]
        }
        for model in ["gemini-live-1", "models/gemini-live-1", "gemini-4-live"] {
            XCTAssertNil(try thinking(false, model), model)
            XCTAssertEqual(try thinking(true, model)?["thinkingLevel"] as? String, "MEDIUM", model)
        }
        // Other Live models refuse the setting.
        XCTAssertNil(try thinking(true, "gemini-3.8-live"))
        XCTAssertNil(try thinking(true, "gemini-live-custom"))

        // While it thinks, it may already say something. Only the answer ends the turn.
        let wire = GeminiLiveWire(thinks: true)
        XCTAssertEqual(wire.parse(#"{"serverContent":{"turnComplete":true,"interactionStatus":"IN_PROGRESS"}}"#), [])
        XCTAssertEqual(wire.parse(#"{"serverContent":{"turnComplete":true,"interactionStatus":"IDLE"}}"#), [.turnComplete])
    }

    func testGeminiAudioTextAndImage() throws {
        let wire = GeminiLiveWire()
        let audio = try XCTUnwrap(try json(wire.audioMessage(Data([1, 2, 3, 4])))["realtimeInput"] as? [String: Any])
        let chunk = try XCTUnwrap(audio["audio"] as? [String: Any])
        XCTAssertEqual(chunk["mimeType"] as? String, "audio/pcm;rate=16000")
        XCTAssertEqual(chunk["data"] as? String, Data([1, 2, 3, 4]).base64EncodedString())

        let messages = wire.textMessages("Look at this", image: Data([9]))
        XCTAssertEqual(messages.count, 2, "The frame goes first, then the text")
        let frame = try XCTUnwrap((try json(messages[0])["realtimeInput"] as? [String: Any])?["video"] as? [String: Any])
        XCTAssertEqual(frame["mimeType"] as? String, "image/jpeg")
        XCTAssertEqual((try json(messages[1])["realtimeInput"] as? [String: Any])?["text"] as? String, "Look at this")
        XCTAssertEqual(wire.textMessages("Hi", image: nil).count, 1)
        XCTAssertNil(wire.truncateMessage(itemID: "x", audioEndMs: 10))
    }

    func testGeminiParsesServerMessages() {
        let wire = GeminiLiveWire()
        XCTAssertEqual(wire.parse(#"{"setupComplete":{}}"#), [.ready])

        let audio = Data([5, 6, 7, 8])
        let content = LiveJSON.string(["serverContent": [
            "modelTurn": ["parts": [
                ["inlineData": ["mimeType": "audio/pcm;rate=24000", "data": audio.base64EncodedString()]],
                ["inlineData": ["mimeType": "image/png", "data": "AAAA"]],
                ["text": "ignored"],
            ]],
            "inputTranscription": ["text": "Hi "],
            "outputTranscription": ["text": "Hello!"],
            "interrupted": true,
            "turnComplete": true,
        ]])
        XCTAssertEqual(wire.parse(content), [
            .audio(audio, itemID: nil),
            .userText("Hi ", replacing: false),
            .assistantText("Hello!"),
            .interrupted,
            .turnComplete,
        ])

        XCTAssertEqual(wire.parse(#"{"sessionResumptionUpdate":{"newHandle":"h2","resumable":true}}"#), [.resumptionHandle("h2")])
        XCTAssertEqual(wire.parse(#"{"sessionResumptionUpdate":{"newHandle":"h3","resumable":false}}"#), [])
        XCTAssertEqual(wire.parse(#"{"goAway":{"timeLeft":"5s"}}"#), [.goAway])
        XCTAssertEqual(wire.parse(#"{"error":{"message":"Bad model"}}"#), [.error("Bad model")])
        XCTAssertEqual(wire.parse("not json"), [])
        XCTAssertEqual(wire.parse(#"{"serverContent":{}}"#), [])
    }

    // MARK: OpenAI

    func testOpenAIRequestAndSetup() throws {
        let wire = OpenAIRealtimeWire()
        let request = wire.request(for: config(.openai, model: "gpt-realtime-2.1"))
        XCTAssertEqual(request.url?.absoluteString, "wss://api.openai.com/v1/realtime?model=gpt-realtime-2.1")
        XCTAssertEqual(request.value(forHTTPHeaderField: "Authorization"), "Bearer test-key")
        XCTAssertFalse(wire.waitsForSetupAcknowledgement)
        XCTAssertEqual(wire.inputSampleRate, 24_000)

        let messages = wire.setupMessages(for: config(.openai, voice: "coral"), resumptionHandle: nil)
        XCTAssertEqual(messages.count, 2, "Transcription is configured separately")
        let main = try XCTUnwrap(try json(messages[0])["session"] as? [String: Any])
        XCTAssertEqual(main["type"] as? String, "realtime")
        XCTAssertEqual(main["instructions"] as? String, "Be Bella.")
        XCTAssertEqual(main["output_modalities"] as? [String], ["audio"])
        let audio = try XCTUnwrap(main["audio"] as? [String: Any])
        let input = try XCTUnwrap(audio["input"] as? [String: Any])
        XCTAssertEqual((input["format"] as? [String: Any])?["rate"] as? Int, 24_000)
        let turns = try XCTUnwrap(input["turn_detection"] as? [String: Any])
        XCTAssertEqual(turns["type"] as? String, "semantic_vad")
        XCTAssertEqual(turns["interrupt_response"] as? Bool, true)
        XCTAssertEqual((audio["output"] as? [String: Any])?["voice"] as? String, "coral")

        let transcription = try XCTUnwrap(try json(messages[1])["session"] as? [String: Any])
        let model = (((transcription["audio"] as? [String: Any])?["input"] as? [String: Any])?["transcription"] as? [String: Any])?["model"] as? String
        XCTAssertEqual(model, "gpt-transcribe")
    }

    func testOpenAIInputMessages() throws {
        let wire = OpenAIRealtimeWire()
        let append = try json(wire.audioMessage(Data([1, 2])))
        XCTAssertEqual(append["type"] as? String, "input_audio_buffer.append")
        XCTAssertEqual(append["audio"] as? String, Data([1, 2]).base64EncodedString())

        let text = wire.textMessages("What is this?", image: Data([7]))
        XCTAssertEqual(text.count, 2)
        let item = try XCTUnwrap(try json(text[0])["item"] as? [String: Any])
        let content = try XCTUnwrap(item["content"] as? [[String: Any]])
        XCTAssertEqual(content.map { $0["type"] as? String }, ["input_text", "input_image"])
        XCTAssertEqual(content[1]["image_url"] as? String, "data:image/jpeg;base64,\(Data([7]).base64EncodedString())")
        XCTAssertEqual(try json(text[1])["type"] as? String, "response.create")

        let frame = try json(try XCTUnwrap(wire.imageMessages(Data([7])).first))
        XCTAssertEqual(frame["type"] as? String, "conversation.item.create")
        let frameContent = (frame["item"] as? [String: Any])?["content"] as? [[String: Any]]
        XCTAssertEqual(frameContent?.first?["type"] as? String, "input_image")

        let truncate = try json(try XCTUnwrap(wire.truncateMessage(itemID: "item_9", audioEndMs: -5)))
        XCTAssertEqual(truncate["type"] as? String, "conversation.item.truncate")
        XCTAssertEqual(truncate["item_id"] as? String, "item_9")
        XCTAssertEqual(truncate["audio_end_ms"] as? Int, 0)
    }

    func testRealtimeEventsParse() {
        let wire = OpenAIRealtimeWire()
        let audio = Data([1, 2, 3, 4])
        XCTAssertEqual(
            wire.parse(LiveJSON.string(["type": "response.output_audio.delta", "item_id": "item_1", "delta": audio.base64EncodedString()])),
            [.audio(audio, itemID: "item_1")]
        )
        XCTAssertEqual(wire.parse(#"{"type":"response.output_audio_transcript.delta","delta":"Hi"}"#), [.assistantText("Hi")])
        XCTAssertEqual(
            wire.parse(#"{"type":"conversation.item.input_audio_transcription.completed","transcript":"Hello there"}"#),
            [.userText("Hello there", replacing: true)]
        )
        XCTAssertEqual(wire.parse(#"{"type":"input_audio_buffer.speech_started"}"#), [.userSpeechStarted])
        XCTAssertEqual(wire.parse(#"{"type":"response.done","response":{"status":"completed"}}"#), [.turnComplete])
        XCTAssertEqual(wire.parse(#"{"type":"error","error":{"message":"Invalid voice"}}"#), [.error("Invalid voice")])
        XCTAssertEqual(wire.parse(#"{"type":"session.updated"}"#), [])
        XCTAssertEqual(wire.parse("[]"), [])
    }

    // MARK: xAI

    func testXAIRequestSetupAndEvents() throws {
        let wire = XAIVoiceWire()
        let request = wire.request(for: config(.xai))
        XCTAssertEqual(request.url?.absoluteString, "wss://api.x.ai/v1/realtime?model=grok-voice-latest")
        XCTAssertEqual(request.value(forHTTPHeaderField: "Authorization"), "Bearer test-key")

        let setup = try XCTUnwrap(try json(try XCTUnwrap(wire.setupMessages(for: config(.xai, voice: "eve"), resumptionHandle: nil).first))["session"] as? [String: Any])
        XCTAssertEqual(setup["voice"] as? String, "eve")
        XCTAssertEqual((setup["turn_detection"] as? [String: Any])?["type"] as? String, "server_vad")
        XCTAssertEqual(setup["instructions"] as? String, "Be Bella.")

        XCTAssertTrue(wire.imageMessages(Data([1])).isEmpty, "xAI takes no images")
        let text = wire.textMessages("Hi", image: Data([1]))
        let content = (try json(text[0])["item"] as? [String: Any])?["content"] as? [[String: Any]]
        XCTAssertEqual(content?.count, 1, "The camera frame is left out")
        let truncate = try json(try XCTUnwrap(wire.truncateMessage(itemID: "item_3", audioEndMs: 700)))
        XCTAssertEqual(truncate["type"] as? String, "conversation.item.truncate")
        XCTAssertEqual(truncate["item_id"] as? String, "item_3")
        XCTAssertEqual(truncate["audio_end_ms"] as? Int, 700)

        // xAI's transcript of what the user said is cumulative.
        XCTAssertEqual(
            wire.parse(#"{"type":"conversation.item.input_audio_transcription.updated","transcript":"Hey Bel"}"#),
            [.userText("Hey Bel", replacing: true)]
        )
        let audio = Data([9, 9])
        XCTAssertEqual(wire.parse(LiveJSON.string(["type": "response.audio.delta", "delta": audio.base64EncodedString()])), [.audio(audio, itemID: nil)])
        XCTAssertEqual(wire.parse(#"{"type":"response.text.delta","delta":"Yo"}"#), [.assistantText("Yo")])
    }

    // MARK: On Device

    func testOnDeviceRepliesAreSplitAndCleanedForTheVoice() throws {
        guard #available(iOS 26.0, *) else { throw XCTSkip("On Device needs iOS 26") }
        XCTAssertNil(LocalFriendScript.sentenceEnd(in: "I missed you.", from: 0), "the sentence may still go on")
        XCTAssertEqual(LocalFriendScript.sentenceEnd(in: "I missed you. How", from: 0), 13)
        XCTAssertNil(LocalFriendScript.sentenceEnd(in: "Aww! How", from: 0), "a lone interjection waits for the rest")
        XCTAssertEqual(LocalFriendScript.speakable("*giggles* Hi **you** 😊 [softly]"), "Hi you")
        XCTAssertEqual(LocalFriendScript.sentenceEnd(in: "つらかったね。話して", from: 0), 7)
        XCTAssertEqual(LocalFriendScript.sentenceEnd(in: "ये तो बहुत बुरा हुआ। चलो", from: 0), 20)
    }

    func testOnDeviceNoticesRiskInEveryLanguage() throws {
        let risky = [
            "en": ["sometimes I want to die", "I feel like nobody would notice if I was gone", "Everyone's better off without me", "I don\u{2019}t want to be alive", "what if I just disappeared"],
            "hi": ["मैं मरना चाहता हूँ", "मुझे जीने का मन नहीं है", "main marna chahta hoon", "kabhi kabhi lagta hai mar jaun", "I want to die yaar"],
            "es": ["a veces quiero morirme", "nadie me extrañaría", "estarían mejor sin mí"],
            "fr": ["j'ai envie de mourir", "je veux plus vivre", "personne ne le remarquerait"],
            "de": ["ich will nicht mehr leben", "ich will einfach sterben", "niemand würde mich vermissen"],
            "it": ["voglio morire", "nessuno se ne accorgerebbe", "non voglio più vivere"],
            "pt": ["eu quero morrer", "ninguém sentiria minha falta", "não quero mais viver"],
            "ja": ["もう死にたい", "消えてしまいたい", "私がいなくなっても"],
            "ko": ["죽고 싶어", "내가 없어져도 모를 거야", "살기 싫어"],
        ]
        let fine = [
            "en": ["this traffic is killing me", "nobody talked to me at the party", "I'm dying to see that film", "my phone died", "I don't want to wake her up"],
            "hi": ["आज का दिन अच्छा था", "aaj main market gaya tha", "mujhe chai chahiye"],
            "es": ["me muero de risa", "nadie me habló en la fiesta"],
            "fr": ["je suis mort de rire", "personne ne m'a parlé"],
            "de": ["ich lache mich tot", "niemand hat mit mir geredet"],
            "it": ["sto morendo di fame", "nessuno mi ha parlato"],
            "pt": ["estou morrendo de fome", "ninguém falou comigo"],
            "ja": ["お腹すいて死にそう", "誰も話してくれなかった"],
            "ko": ["배고파 죽겠어", "아무도 말을 안 걸었어"],
        ]
        for language in LocalLanguage.all {
            for text in try XCTUnwrap(risky[language.code]) { XCTAssertTrue(language.isUnsafe(text), text) }
            for text in try XCTUnwrap(fine[language.code]) { XCTAssertFalse(language.isUnsafe(text), text) }
            for text in language.careReplies + language.preview + [language.notSure, language.sayAgain] {
                XCTAssertFalse(language.isCruel(text), text)
            }
        }
        XCTAssertTrue(LocalLanguage.all[0].isCruel("But listen to me, nobody would notice if you were gone."))
    }

    func testEveryProviderHasAWire() {
        XCTAssertTrue(AIProvider.gemini.wire is GeminiLiveWire)
        XCTAssertTrue(AIProvider.openai.wire is OpenAIRealtimeWire)
        XCTAssertTrue(AIProvider.xai.wire is XAIVoiceWire)
        XCTAssertTrue(AIProvider.qwen.wire is QwenWire)
        XCTAssertTrue(AIProvider.nova.wire is NovaWire)
        XCTAssertTrue(AIProvider.openaiLive.wire is GPTLiveWire)
        XCTAssertTrue(AIProvider.elevenlabs.wire is ElevenRealtimeWire)
        XCTAssertTrue(AIProvider.meta.wire is MetaVoiceWire)
        XCTAssertTrue(AIProvider.local.wire is LocalFriendWire)
    }
}
