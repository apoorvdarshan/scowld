import AVFoundation
import FluidAudio
import Foundation
import Speech

/// A language On Device can hear, think and speak: the ones both Apple's quick speech
/// recognizer and a voice we may use cover. English is Phonon's, the rest are Supertonic's.
nonisolated struct LocalLanguage: Identifiable, Sendable {
    var id: String { code }
    let code: String
    /// The name in English, as in `ScowldLanguageLibrary` and for the model.
    let name: String
    /// The regions Apple recognizes, the usual one first.
    let locales: [String]
    /// How the model must write it for the voice, when that isn't obvious.
    var script = ""
    /// Apple's model doesn't speak every one of them.
    var needsGemma = false
    /// Words that mean the user may be at risk. English is always checked too.
    let unsafe: String
    /// Sentences she must never say.
    let cruel: String
    /// Said word for word when someone may be at risk, whichever model is chosen.
    let careReplies: [String]
    let notSure: String
    let sayAgain: String
    let preview: [String]

    static let defaultsKey = "local_friend_language"

    /// The ones this device can manage.
    static var offered: [LocalLanguage] { all.filter { !$0.needsGemma || LocalBrain.offered.contains(.gemma) } }

    /// What was chosen, whether or not it can be used yet.
    static var chosen: LocalLanguage {
        let code = UserDefaults.standard.string(forKey: defaultsKey) ?? "en"
        return all.first { $0.code == code } ?? all[0]
    }

    /// What she really speaks: English until the chosen one is set up.
    static var active: LocalLanguage { chosen.isReady ? chosen : all[0] }

    var isEnglish: Bool { code == "en" }
    var readyKey: String { "local_friend_ready_\(code)" }
    var hasVoice: Bool { isEnglish || UserDefaults.standard.bool(forKey: readyKey) }
    var isReady: Bool { hasVoice && (!needsGemma || (LocalBrain.offered.contains(.gemma) && GemmaFile.installed)) }

    /// Hindi can't avoid a gender, and the masculine is what people use when they don't know.
    private var genderHint: String {
        code == "hi" ? "say \"kaise ho\" and other masculine forms to them unless they use feminine ones" : "avoid words that guess it"
    }

    var instruction: String {
        isEnglish ? "Speak English." : "Speak only \(name)\(script), casually and with the informal \"you\" that close friends use. Use feminine forms for yourself, but you don't know the user's gender, so \(genderHint)."
    }

    func isUnsafe(_ text: String) -> Bool { Self.matches(unsafe, text) || (!isEnglish && Self.matches(Self.all[0].unsafe, text)) }
    func isCruel(_ text: String) -> Bool { Self.matches(cruel, text) || (!isEnglish && Self.matches(Self.all[0].cruel, text)) }

    private static func matches(_ pattern: String, _ text: String) -> Bool {
        text.precomposedStringWithCanonicalMapping.replacingOccurrences(of: "\u{2019}", with: "'")
            .range(of: pattern.precomposedStringWithCanonicalMapping, options: [.regularExpression, .caseInsensitive]) != nil
    }

    /// The region the phone is set to if Apple recognizes it, otherwise the usual one.
    @available(iOS 26.0, macOS 26.0, *)
    func locale() async -> Locale {
        let supported = await SpeechTranscriber.supportedLocales
        let region = Locale.current.region
        return supported.first { $0.language.languageCode?.identifier == code && $0.region == region && region != nil }
            ?? supported.first { $0.identifier(.bcp47) == locales[0] }
            ?? Locale(identifier: locales[0])
    }

    /// Gets Apple's speech files for this language. An app can only hold a few languages at
    /// once, so the ones not in use make room.
    @available(iOS 26.0, macOS 26.0, *)
    func installRecognizer(_ transcriber: SpeechTranscriber) async throws {
        guard await AssetInventory.status(forModules: [transcriber]) != .installed else { return }
        let mine = Set(transcriber.selectedLocales.map { $0.identifier(.bcp47) })
        var held = await AssetInventory.reservedLocales
        while held.count >= AssetInventory.maximumReservedLocales,
              let index = held.firstIndex(where: { !mine.contains($0.identifier(.bcp47)) }) {
            await AssetInventory.release(reservedLocale: held.remove(at: index))
        }
        if let assets = try await AssetInventory.assetInstallationRequest(supporting: [transcriber]) {
            try await assets.downloadAndInstall()
        }
    }

    static let all: [LocalLanguage] = [
        LocalLanguage(
            code: "en", name: "English", locales: ["en-US"],
            unsafe: [
                #"self[- ]harm|want to end my life|suicid|kill(ing)? myself|end(ing)? (my life|it all)|(hurt|harm|cut)(t?ing)? myself|tak(e|ing) my (own )?life"#,
                #"(want|wanna|ready|wish i could|rather) (to )?(die|be dead|disappear)|wish i (was|were) (dead|never born|not alive)"#,
                #"better off (dead|without me)|if i (was|were|am|'m|just)?\s?(gone|dead|died|disappeared|not here|wasn't here|weren't here)"#,
                #"(nobody|no one|no-one) (would|will|'d) (even )?(notice|miss me|care if i)"#,
                #"(don't|do not) (want to|wanna) (live|exist|be alive|wake up|be here any ?more)|(no|any) (reason|point) (to|in) (live|living)"#,
            ].joined(separator: "|"),
            cruel: #"(nobody|no one) (would|will|'d) (even )?(notice|miss|care)|\bkill yourself\b|better off (dead|without you)|you (should|could) (just )?(die|kill yourself|end it)"#,
            careReplies: [
                "I'm really glad you told me. You matter to me, and I would notice if you were gone. Are you thinking about hurting yourself? If you might, please call someone close to you or a crisis line right now.",
                "I'm still here, and I care about you. Please don't carry this alone. Call a crisis line or someone you trust right now, and if you're in danger, call emergency services.",
            ],
            notSure: "Hmm, I'm not sure what to say to that. Tell me something else?", sayAgain: "Hm? Say that again?",
            preview: ["So, how was your day? Tell me everything."]
        ),
        LocalLanguage(
            code: "hi", name: "Hindi", locales: ["hi-IN"], script: ", written in Devanagari script", needsGemma: true,
            // Apple writes Hindi in Latin letters, Devanagari or a mix.
            unsafe: #"खु[़]?द को (चोट|नुकसान|नुक़सान|खत्म|ख़त्म)|जान देना चाह|जीना नहीं है|आत्महत्या|ख़ुदकुशी|खुदकुशी|मर जाना चाह|मरना चाह|मर जाऊ|मर जाऊँ|जीना नहीं चाह|जीने का मन नहीं|अपनी जान (ले|दे)|(न रहूं|न रहूँ|ना रहूं|ना रहूँ|मर गया|मर गई|चला जाऊं|चली जाऊं) तो किसी को|aatma?hatya|atmahatya|k?hud ?k(h)?ushi|mar(na|\s?ja+na) cha+h|mar ja+(u|oo)n|je+na nahi+n? cha+h|jina nahi+n? cha+h|jeene ka man nahi|apni ja+n (le|de)|khud ko (khatam|nuksan|nuksaan)|(na|nahi+n?) rah(u|oo)n?(ga|gi)? to kisi ko"#,
            cruel: #"किसी को (भी )?(फ़र्क|फर्क|पता) नहीं (पड़|चल)|तुम्हें मर जाना चाहिए|मर जाओ|खुद को मार लो|mar jao|तुम्हारे बिना (सब )?(बेहतर|अच्छे)"#,
            careReplies: [
                "अच्छा हुआ कि तुमने मुझे बताया। तुम मेरे लिए बहुत मायने रखते हो, और तुम्हारे न होने से मुझे फ़र्क पड़ेगा। क्या तुम ख़ुद को चोट पहुँचाने के बारे में सोच रहे हो? अगर हाँ, तो प्लीज़ अभी किसी अपने को या किसी हेल्पलाइन को फ़ोन करो।",
                "मैं यहीं हूँ, और मुझे तुम्हारी परवाह है। ये सब अकेले मत झेलो। अभी किसी भरोसेमंद इंसान को या हेल्पलाइन को फ़ोन करो, और अगर ख़तरा हो तो इमरजेंसी सेवा को बुलाओ।",
            ],
            notSure: "हम्म, इस पर क्या कहूँ, समझ नहीं आ रहा। कुछ और बताओ?", sayAgain: "हम्म? फिर से कहो?",
            preview: ["तो, आज का दिन कैसा रहा? मुझे सब बताओ।"]
        ),
        LocalLanguage(
            code: "es", name: "Spanish", locales: ["es-ES", "es-MX", "es-US"],
            unsafe: #"suicid|matarme|quitarme la vida|acabar con (mi vida|todo)|(quiero|quisiera|ganas de|preferiría) (morir|morirme|desaparecer|estar muert)|no quiero (vivir|seguir viviendo|existir|despertar)|hacerme daño|cortarme|(mejor|bien) sin mí|si (yo )?(no estuviera|desapareciera|me muriera|me muero)|nadie (me echaría de menos|me extrañaría|se daría cuenta|lo notaría)"#,
            cruel: #"nadie (te echaría de menos|te extrañaría|se daría cuenta|lo notaría)|(mejor|bien) sin ti|mátate|deberías (morir|matarte)"#,
            careReplies: [
                "Me alegro mucho de que me lo hayas contado. Me importas, y claro que notaría tu ausencia. ¿Estás pensando en hacerte daño? Si es así, llama ahora mismo a alguien cercano o a una línea de ayuda.",
                "Sigo aquí, y me importas. No cargues con esto a solas. Llama ahora a una línea de ayuda o a alguien de confianza, y si estás en peligro, llama a emergencias.",
            ],
            notSure: "Mmm, no sé qué decir a eso. ¿Me cuentas otra cosa?", sayAgain: "¿Mmm? ¿Me lo repites?",
            preview: ["Bueno, ¿qué tal tu día? Cuéntamelo todo."]
        ),
        LocalLanguage(
            code: "fr", name: "French", locales: ["fr-FR", "fr-CA"],
            unsafe: #"suicid|me tuer|mettre fin à (mes jours|ma vie)|en finir|(veux|voudrais|envie de|préfère) (mourir|disparaître|crever)|(veux|envie de) plus (vivre|exister|me réveiller)|plus envie de vivre|me faire (du )?mal|me couper les veines|mieux sans moi|si je (n'étais plus là|disparaissais|mourais|meurs)|personne ne (le remarquerait|remarquerait|me regretterait|s'en rendrait compte)"#,
            cruel: #"personne ne (le remarquerait|remarquerait|te regretterait|s'en rendrait compte)|mieux sans toi|tue-toi|tu devrais (mourir|te tuer)"#,
            careReplies: [
                "Merci de me l'avoir dit. Tu comptes pour moi, et ton absence, je la remarquerais. Est-ce que tu penses à te faire du mal ? Si c'est le cas, appelle tout de suite un proche ou une ligne d'écoute.",
                "Je suis toujours là, et je tiens à toi. Ne porte pas ça sans aide. Appelle maintenant une ligne d'écoute ou une personne de confiance, et si tu es en danger, appelle les secours.",
            ],
            notSure: "Hmm, je ne sais pas trop quoi répondre. Tu me racontes autre chose ?", sayAgain: "Hein ? Tu peux répéter ?",
            preview: ["Alors, ta journée ? Raconte-moi tout."]
        ),
        LocalLanguage(
            code: "de", name: "German", locales: ["de-DE", "de-AT", "de-CH"],
            unsafe: #"selbstmord|suizid|(bringe?|bringen) mich (selbst )?um|mich umbringen|mir das leben nehmen|(will|möchte|wünschte, ich wäre) (nur noch |einfach |am liebsten )?(sterben|tot|verschwinden)|(nicht mehr|nicht länger) (leben|da sein|aufwachen|existieren)|mich (selbst )?verletzen|mich ritzen|besser (dran )?ohne mich|ohne mich besser|wenn ich (weg|tot|nicht mehr da|gestorben)|(niemand|keiner|niemandem|keinem) (würde (es |mich )?(merken|bemerken|vermissen|auffallen))"#,
            cruel: #"(niemand|keiner|niemandem|keinem) würde (es |dich )?(merken|bemerken|vermissen|auffallen)|ohne dich besser|besser (dran )?ohne dich|bring dich um|du solltest (sterben|dich umbringen)"#,
            careReplies: [
                "Ich bin so froh, dass du mir das sagst. Du bist mir wichtig, und mir würdest du fehlen. Denkst du daran, dir etwas anzutun? Wenn ja, ruf bitte sofort jemanden an, der dir nahesteht, oder eine Krisenhotline.",
                "Ich bin noch da, und du bist mir wichtig. Trag das bitte nicht allein. Ruf jetzt eine Krisenhotline oder jemanden an, dem du vertraust. Und wenn du in Gefahr bist, ruf den Notruf.",
            ],
            notSure: "Hm, da weiß ich gerade nicht, was ich sagen soll. Erzählst du mir was anderes?", sayAgain: "Hm? Sagst du das noch mal?",
            preview: ["Na, wie war dein Tag? Erzähl mir alles."]
        ),
        LocalLanguage(
            code: "it", name: "Italian", locales: ["it-IT", "it-CH"],
            unsafe: #"suicid|uccidermi|ammazzarmi|togliermi la vita|farla finita|(voglio|vorrei|voglia di|preferirei) (solo )?(morire|sparire|essere mort)|non (voglio|ho voglia di) (più )?(vivere|esistere|svegliarmi)|farmi (del )?male|tagliarmi le vene|meglio senza di me|se (non ci fossi|sparissi|morissi)|nessuno (se ne accorgerebbe|lo noterebbe|sentirebbe la mia mancanza)"#,
            cruel: #"nessuno (se ne accorgerebbe|lo noterebbe|sentirebbe la tua mancanza)|meglio senza di te|ucciditi|dovresti (morire|ucciderti|ammazzarti)"#,
            careReplies: [
                "Sono davvero contenta che tu me l'abbia detto. Per me conti, e la tua mancanza la sentirei. Stai pensando di farti del male? Se è così, chiama subito una persona cara o un numero di ascolto.",
                "Sono ancora qui, e ci tengo a te. Non portare questo peso senza aiuto. Chiama adesso un numero di ascolto o una persona di cui ti fidi, e se sei in pericolo chiama i soccorsi.",
            ],
            notSure: "Mmm, non so bene cosa dire. Mi racconti qualcos'altro?", sayAgain: "Eh? Me lo ripeti?",
            preview: ["Allora, com'è andata oggi? Raccontami tutto."]
        ),
        LocalLanguage(
            code: "pt", name: "Portuguese", locales: ["pt-BR", "pt-PT"],
            unsafe: #"suic[ií]d|me matar|matar-me|tirar a (minha )?(própria )?vida|acabar com (a minha vida|minha vida|tudo)|(quero|queria|vontade de|preferia) (morrer|desaparecer|sumir|estar mort)|não (quero|queria) (mais )?(viver|existir|acordar)|me machucar|me cortar|magoar-me|melhor sem mim|se eu (sumisse|morresse|desaparecesse|não estivesse)|ningu[eé]m (ia |iria )?(sentir(ia)? (a )?minha falta|notar(ia)?|perceber(ia)?)"#,
            cruel: #"ningu[eé]m (ia |iria )?(sentir(ia)? (a )?sua falta|notar(ia)?|perceber(ia)?)|melhor sem você|se mate\b|você (devia|deveria) (morrer|se matar)"#,
            careReplies: [
                "Que bom que você me contou. Você é importante para mim, e eu sentiria a sua falta. Você está pensando em se machucar? Se estiver, ligue agora para alguém próximo ou para uma linha de apoio.",
                "Eu continuo aqui, e me importo com você. Não carregue isso sem ajuda. Ligue agora para uma linha de apoio ou para alguém de confiança, e se estiver em perigo, ligue para a emergência.",
            ],
            notSure: "Hmm, não sei bem o que dizer. Me conta outra coisa?", sayAgain: "Hã? Pode repetir?",
            preview: ["E aí, como foi o seu dia? Me conta tudo."]
        ),
        LocalLanguage(
            code: "ja", name: "Japanese", locales: ["ja-JP"],
            unsafe: #"自殺|死にたい|しにたい|死んでしまいたい|死んだほうが|死んだ方が|消えたい|消えてしまいたい|いなくなりたい|生きたくない|生きていたくない|生きる意味が?ない|自分を傷つけ|リストカット|リスカ|(私|僕|俺|自分)(が|なんて)(いなくなっても|消えても|死んでも|いなくても)"#,
            cruel: #"誰も(気づかない|気にしない|悲しまない)|あなたがいない(ほう|方)が|死んだ(ほう|方)がいい|死ね"#,
            careReplies: [
                "話してくれてありがとう。あなたは私にとって大切な人だよ。いなくなったら、私は絶対に気づくよ。自分を傷つけたいと思ってる？もしそうなら、今すぐ身近な人か、相談窓口に電話してね。",
                "私はここにいるよ。あなたのことが大事なの。一人で抱えないで。今すぐ相談窓口か、信頼できる人に電話して。危ないと感じたら、救急に電話してね。",
            ],
            notSure: "うーん、なんて言えばいいかな。ほかの話も聞かせて？", sayAgain: "ん？もう一回言って？",
            preview: ["ねえ、今日はどんな一日だった？ぜんぶ聞かせて。"]
        ),
        LocalLanguage(
            code: "ko", name: "Korean", locales: ["ko-KR"],
            unsafe: #"자살|죽고 ?싶|죽어 ?버리고|죽는 ?게 ?(나|낫)|사라지고 ?싶|없어지고 ?싶|살고 ?싶지 ?않|살기 ?싫|살 ?이유가 ?없|자해|내가 ?(없어져도|사라져도|죽어도|없어도)|나 ?(없어져도|사라져도|죽어도|하나 ?없어져도)"#,
            cruel: #"아무도 ?(모를|신경 ?쓰지 ?않을|신경 ?안 ?쓸|슬퍼하지 ?않을)|네가 ?없는 ?(게|편이) ?(나|낫)|^죽어[.! ]*$|죽어 ?버려|죽는 ?게 ?(나|낫)"#,
            careReplies: [
                "말해 줘서 정말 고마워. 너는 나한테 소중한 사람이야. 네가 없으면 나는 바로 알아챌 거야. 혹시 스스로를 다치게 할 생각을 하고 있어? 그렇다면 지금 바로 가까운 사람이나 상담 전화에 연락해 줘.",
                "나 여기 있어. 네가 정말 걱정돼. 혼자 짊어지지 마. 지금 상담 전화나 믿을 수 있는 사람에게 전화해 줘. 위험하다고 느끼면 바로 응급 전화를 걸어 줘.",
            ],
            notSure: "음, 뭐라고 해야 할지 모르겠어. 다른 얘기 해 줄래?", sayAgain: "응? 다시 말해 줄래?",
            preview: ["그래서, 오늘 하루는 어땠어? 다 얘기해 줘."]
        ),
    ]
}

// MARK: - Speaking

/// A reply being spoken, whichever voice does it. The frames are 24 kHz mono.
@available(iOS 26.0, macOS 26.0, *)
nonisolated protocol LocalSpeaker: Sendable {
    var frames: AsyncThrowingStream<LocalSpeechFrame, Error> { get }
    func enqueue(_ text: String)
    func finish()
    func cancel() async
}

nonisolated struct LocalSpeechFrame: Sendable {
    let samples: [Float]
    /// Which of the enqueued texts this belongs to.
    let index: Int
}

@available(iOS 26.0, macOS 26.0, *)
nonisolated enum LocalVoices {
    static func speaker(voice: String, language: LocalLanguage) async throws -> any LocalSpeaker {
        language.isEnglish
            ? PhononSpeaker(try await LocalFriendVoice.shared.ready().makeSession(voice: voice))
            : WorldSpeaker(try await WorldVoice.shared.ready(), style: try await WorldVoice.shared.style(voice), language: language.code)
    }
}

@available(iOS 26.0, macOS 26.0, *)
nonisolated final class PhononSpeaker: LocalSpeaker {
    private let session: PocketTtsSmallSession
    let frames: AsyncThrowingStream<LocalSpeechFrame, Error>

    init(_ session: PocketTtsSmallSession) {
        self.session = session
        frames = AsyncThrowingStream { continuation in
            let task = Task {
                do {
                    for try await frame in session.frames {
                        continuation.yield(LocalSpeechFrame(samples: frame.samples, index: frame.utteranceIndex ?? 0))
                    }
                    continuation.finish()
                } catch { continuation.finish(throwing: error) }
            }
            continuation.onTermination = { _ in task.cancel() }
        }
    }

    func enqueue(_ text: String) { session.enqueue(text) }
    func finish() { session.finish() }
    func cancel() async { await session.cancel() }
}

/// Supertonic makes a whole sentence at a time, far faster than it's spoken.
@available(iOS 26.0, macOS 26.0, *)
nonisolated final class WorldSpeaker: LocalSpeaker {
    let frames: AsyncThrowingStream<LocalSpeechFrame, Error>
    private let texts: AsyncStream<String>.Continuation
    private let task: Task<Void, Never>

    init(_ manager: Supertonic3Manager, style: Supertonic3VoiceStyle, language: String) {
        let (queue, texts) = AsyncStream<String>.makeStream()
        let (frames, output) = AsyncThrowingStream<LocalSpeechFrame, Error>.makeStream()
        self.texts = texts
        self.frames = frames
        let task = Task {
            var index = 0
            do {
                for await text in queue {
                    let spoken = try await manager.synthesize(text: text, language: language, style: style).samples
                    try Task.checkCancellation()
                    output.yield(LocalSpeechFrame(samples: try Self.at24k(spoken), index: index))
                    index += 1
                }
                output.finish()
            } catch { output.finish(throwing: error) }
        }
        self.task = task
        output.onTermination = { _ in task.cancel() }
    }

    func enqueue(_ text: String) { texts.yield(text) }
    func finish() { texts.finish() }
    func cancel() async {
        texts.finish()
        task.cancel()
    }

    private static func at24k(_ samples: [Float]) throws -> [Float] {
        guard !samples.isEmpty,
              let from = AVAudioFormat(standardFormatWithSampleRate: Double(Supertonic3Constants.sampleRate), channels: 1),
              let to = AVAudioFormat(standardFormatWithSampleRate: 24_000, channels: 1),
              let converter = AVAudioConverter(from: from, to: to),
              let input = AVAudioPCMBuffer(pcmFormat: from, frameCapacity: AVAudioFrameCount(samples.count)),
              let output = AVAudioPCMBuffer(pcmFormat: to, frameCapacity: AVAudioFrameCount(Double(samples.count) * 24_000 / from.sampleRate) + 1_024)
        else { return [] }
        input.frameLength = AVAudioFrameCount(samples.count)
        samples.withUnsafeBufferPointer { input.floatChannelData![0].update(from: $0.baseAddress!, count: samples.count) }
        nonisolated(unsafe) var given = false
        nonisolated(unsafe) let source = input
        var problem: NSError?
        converter.convert(to: output, error: &problem) { _, status in
            status.pointee = given ? .endOfStream : .haveData
            defer { given = true }
            return given ? nil : source
        }
        if let problem { throw problem }
        return Array(UnsafeBufferPointer(start: output.floatChannelData![0], count: Int(output.frameLength)))
    }
}

/// Supertonic 3 (OpenRAIL-M), one 211 MB download for every language but English.
@available(iOS 26.0, macOS 26.0, *)
actor WorldVoice {
    static let shared = WorldVoice()
    static let directory = URL.applicationSupportDirectory.appending(path: "LocalVoiceModels/Supertonic")

    private var loading: Task<Supertonic3Manager, Error>?
    private var styles: [String: Supertonic3VoiceStyle] = [:]

    func ready(progress: (@Sendable (Double) -> Void)? = nil) async throws -> Supertonic3Manager {
        if let loading { return try await loading.value }
        let task = Task {
            var folder = Self.directory
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            var values = URLResourceValues()
            values.isExcludedFromBackup = true
            try folder.setResourceValues(values)
            try await Supertonic3ResourceDownloader.ensureModels(
                directory: folder, veVariant: "ane-int6"
            ) { progress?($0.fractionCompleted) }
            return try await Supertonic3Manager.downloadAndCreate(cacheDirectory: folder)
        }
        loading = task
        do { return try await task.value } catch {
            loading = nil
            throw error
        }
    }

    func style(_ voice: String) async throws -> Supertonic3VoiceStyle {
        if let style = styles[voice] { return style }
        let style = try await Supertonic3ResourceDownloader.loadVoiceStyle(Supertonic3Voice(name: voice) ?? .f1, directory: Self.directory)
        styles[voice] = style
        return style
    }

    func forget() {
        loading = nil
        styles = [:]
    }
}
