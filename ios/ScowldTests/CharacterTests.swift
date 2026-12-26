import XCTest
@testable import Scowld

/// Who can be chosen, and who they are.
@MainActor
final class CastTests: XCTestCase {
    private func cleanDefaults() {
        let defaults = DefaultsSnapshot()
        defaults.clear()
        addTeardownBlock { defaults.restore() }
    }

    func testTheWholeCastIsDefinedWithTextsOfTheirOwn() {
        let cast = CharacterPack.cast
        XCTAssertEqual(cast.map(\.id), ["bella", "ciel", "hana", "mika", "zara", "rei", "luna", "sol", "kai", "ren", "leo"])
        XCTAssertEqual(cast.filter { $0.gender == .male }.map(\.name), ["Kai", "Ren", "Leo"])
        for texts in [cast.map(\.name), cast.map(\.tagline), cast.map(\.personality)] {
            XCTAssertEqual(Set(texts).count, cast.count, "Two characters share a text")
            XCTAssertFalse(texts.contains(""))
        }
        for pack in cast {
            XCTAssertLessThanOrEqual(pack.tagline.count, 45, "\(pack.name)'s tagline is too long for the pickers")
        }
    }

    /// A folder like the companion's, with these models in it.
    private func folder(with ids: [String]) throws -> URL {
        let folder = FileManager.default.temporaryDirectory.appending(path: UUID().uuidString)
        let models = folder.appending(path: "vrm")
        try FileManager.default.createDirectory(at: models, withIntermediateDirectories: true)
        for id in ids { try Data().write(to: models.appending(path: id + ".vrm")) }
        addTeardownBlock { try FileManager.default.removeItem(at: folder) }
        return folder
    }

    func testACharacterIsOfferedOnceTheirModelIsInTheApp() throws {
        XCTAssertEqual(CharacterPack.offered(in: try folder(with: ["kai", "bella", "somebody"])).map(\.id), ["bella", "kai"])
        let everyone = CharacterPack.cast.map(\.id)
        XCTAssertEqual(CharacterPack.offered(in: try folder(with: everyone)).map(\.id), everyone)
        // There is always someone to talk to.
        XCTAssertEqual(CharacterPack.offered(in: try folder(with: [])).map(\.id), ["bella"])
        XCTAssertEqual(CharacterPack.offered(in: nil).map(\.id), ["bella"])
    }

    func testEveryModelInTheAppHasACharacter() throws {
        let models = try XCTUnwrap(CompanionFiles.folder).appending(path: "vrm")
        let files = try FileManager.default.contentsOfDirectory(atPath: models.path).filter { $0.hasSuffix(".vrm") }
        XCTAssertEqual(Set(files), Set(CharacterPack.defaultPacks.map { $0.id + ".vrm" }))
        XCTAssertEqual(CharacterPack.defaultPacks.first?.id, "bella", "Bella is the default")
    }

    func testAMissingPictureOrRecordingIsNotAProblem() {
        let nobody = CharacterPack(id: "nobody", name: "Nobody", gender: .male, tagline: "", personality: "")
        XCTAssertNil(nobody.image(.preview))
        XCTAssertNil(nobody.image(.screen))
        XCTAssertNil(nobody.recording)
    }

    func testEveryPromptDescribesItsCharacter() {
        cleanDefaults()
        for pack in CharacterPack.cast {
            let prompt = SystemPromptTemplate.build(conversationContext: [], character: pack, characterName: pack.name, cameraAvailable: false)
            XCTAssertTrue(prompt.hasPrefix("You are \(pack.name), a friend and AI companion with an anime avatar. \(pack.personality)"))
            XCTAssertTrue(prompt.contains(pack.gender == .male ? "You're an adult man;" : "You're an adult woman;"))
            XCTAssertTrue(prompt.contains("- Your name is \(pack.name)."))
        }
    }

    func testTheUsersOwnNameAndPromptWin() {
        cleanDefaults()
        CharacterPack.defaultPacks[1].select()
        UserDefaults.standard.set("Nova", forKey: "character_name")
        var prompt = SystemPromptTemplate.build(conversationContext: [], cameraAvailable: false)
        XCTAssertTrue(prompt.hasPrefix("You are Nova, a friend"))
        XCTAssertTrue(prompt.contains(CharacterPack.selected.personality))

        UserDefaults.standard.set("Speak like a pirate.", forKey: SystemPromptTemplate.customPromptKey)
        prompt = SystemPromptTemplate.build(conversationContext: [], cameraAvailable: false)
        XCTAssertTrue(prompt.hasPrefix("You are Nova. Speak like a pirate."))
        XCTAssertFalse(prompt.contains(CharacterPack.selected.personality))
    }

    /// Up to 2.1.5, saving the character with an empty prompt stored the default text.
    func testTheDefaultPromptSavedByEarlierVersionsIsNotACustomOne() {
        cleanDefaults()
        for saved in [SystemPromptTemplate.earlierDefault, "", "  \n"] {
            UserDefaults.standard.set(saved, forKey: SystemPromptTemplate.customPromptKey)
            XCTAssertEqual(SystemPromptTemplate.customPrompt, "")
            let prompt = SystemPromptTemplate.build(conversationContext: [], cameraAvailable: false)
            XCTAssertTrue(prompt.contains(CharacterPack.selected.personality))
        }
    }

    func testHandsFreeListensForEveryName() {
        for pack in CharacterPack.cast {
            XCTAssertTrue(HandsFreeWakeListener.nameCandidates(for: pack.name).contains(pack.id), pack.name)
        }
        // "Soul" alone is an everyday word and must not start a conversation.
        let sol = HandsFreeWakeListener.nameCandidates(for: "Sol")
        XCTAssertTrue(sol.contains("hey soul"))
        XCTAssertFalse(sol.contains("soul"))
    }
}

/// Which voice a character speaks with. Everything here holds whether or not a
/// provider offers male voices.
@MainActor
final class CharacterVoiceTests: XCTestCase {
    private let defaults = UserDefaults.standard

    override func setUp() async throws {
        let snapshot = DefaultsSnapshot()
        snapshot.clear()
        addTeardownBlock { snapshot.restore() }
    }

    private func character(_ id: String) throws -> CharacterPack {
        try XCTUnwrap(CharacterPack.cast.first { $0.id == id })
    }

    private func voice(_ id: String, _ provider: AIProvider = .gemini) throws -> String {
        HostedServiceConfig.selectedVoice(for: provider, character: try character(id))
    }

    func testEveryoneSpeaksWithAVoiceOfTheirGender() {
        for provider in AIProvider.allCases {
            for pack in CharacterPack.cast {
                let id = HostedServiceConfig.selectedVoice(for: provider, character: pack)
                XCTAssertTrue(provider.voices(for: pack.gender).contains { $0.id == id }, "\(pack.name), \(provider)")
                if provider.voices.contains(where: { $0.gender == pack.gender }) {
                    XCTAssertEqual(provider.voices.first { $0.id == id }?.gender, pack.gender, "\(pack.name), \(provider)")
                }
            }
        }
    }

    func testTheVoicesChosenForCharactersSuitThem() {
        for pack in CharacterPack.cast {
            for (provider, id) in pack.voices {
                let voice = provider.voices.first { $0.id == id }
                if pack.gender == .female { XCTAssertNotNil(voice, "\(provider) has no \(id) for \(pack.name)") }
                if let voice { XCTAssertEqual(voice.gender, pack.gender, "\(pack.name), \(provider)") }
            }
        }
    }

    func testPeopleWhoUpdateHearNoChange() throws {
        // Earlier versions saved the default voice at every launch.
        defaults.set("Leda", forKey: AIProvider.gemini.voiceDefaultsKey)
        XCTAssertEqual(try voice("bella"), "Leda")
        XCTAssertEqual(try voice("ciel"), "Leda")
        XCTAssertEqual(try voice("hana"), "Vindemiatrix", "A saved default is not a pick")

        defaults.set("Kore", forKey: AIProvider.gemini.voiceDefaultsKey)
        for girl in ["bella", "ciel", "hana"] {
            XCTAssertEqual(try voice(girl), "Kore", "A picked voice stays while it suits the character")
        }
    }

    func testAPickedVoiceComesBackAfterSwitchingToTheOtherGenderAndBack() throws {
        let bella = try character("bella")
        let kai = try character("kai")
        HostedServiceConfig.pickVoice("Kore", for: .gemini, character: bella)
        XCTAssertEqual(try voice("ciel"), "Kore")
        XCTAssertTrue(AIProvider.gemini.voices(for: .male).contains { $0.id == (try? voice("kai")) })

        let his = try XCTUnwrap(AIProvider.gemini.voices(for: .male).last).id
        HostedServiceConfig.pickVoice(his, for: .gemini, character: kai)
        XCTAssertEqual(try voice("kai"), his)
        XCTAssertEqual(try voice("leo"), his)
        XCTAssertEqual(try voice("bella"), "Kore")
        XCTAssertEqual(try voice("bella", .openai), "marin", "Each provider has its own pick")
    }

    func testOnlyAChangeCountsAsAPick() throws {
        let bella = try character("bella")
        // Saving Settings without touching the voice.
        HostedServiceConfig.pickVoice("Leda", for: .gemini, character: bella)
        XCTAssertEqual(try voice("hana"), "Vindemiatrix")
        // Going back to the default on purpose.
        HostedServiceConfig.pickVoice("Kore", for: .gemini, character: bella)
        HostedServiceConfig.pickVoice("Leda", for: .gemini, character: bella)
        XCTAssertEqual(try voice("hana"), "Leda")
    }

    func testAVoiceTheProviderDoesNotListFallsBack() throws {
        for id in ["bella", "kai"] {
            let pack = try character(id)
            HostedServiceConfig.pickVoice("Gone", for: .xai, character: pack)
            XCTAssertEqual(try voice(id, .xai), AIProvider.xai.defaultVoice(for: pack.gender))
        }
        let guest = CharacterPack(id: "guest", name: "Guest", gender: .female, tagline: "", personality: "", voices: [.gemini: "Gone"])
        XCTAssertEqual(HostedServiceConfig.selectedVoice(for: .gemini, character: guest), "Leda")
    }

    func testAFemaleVoiceForABoyIsExplained() throws {
        let kai = try character("kai")
        for provider in AIProvider.allCases {
            XCTAssertNil(try character("bella").voiceNote(for: provider))
            let hasMaleVoice = provider.voices.contains { $0.gender == .male }
            XCTAssertEqual(kai.voiceNote(for: provider) == nil, hasMaleVoice, provider.rawValue)
        }
        let note = try XCTUnwrap(kai.voiceNote(for: .lfm))
        XCTAssertTrue(note.contains("LFM3") && note.contains("Kai"), note)
    }
}

/// The app's texts in every language.
@MainActor
final class LocalizationTests: XCTestCase {
    private func texts(_ language: String) throws -> [String: String] {
        let url = try XCTUnwrap(Bundle.main.url(forResource: "Localizable", withExtension: "strings", subdirectory: nil, localization: language), language)
        return try XCTUnwrap(NSDictionary(contentsOf: url) as? [String: String], language)
    }

    /// The placeholders of a text, sorted, with "%1$@" counted as "%@".
    private func placeholders(_ text: String) -> [String] {
        text.matches(of: /%(?:\d\$)?([@d])/).map { String($0.1) }.sorted()
    }

    func testEveryLanguageHasEveryText() throws {
        let english = try texts("en")
        let languages = Bundle.main.localizations.filter { $0 != "Base" }
        XCTAssertEqual(languages.count, ScowldLanguageLibrary.options.count)
        for language in languages {
            let translated = try texts(language)
            XCTAssertEqual(Set(translated.keys).symmetricDifference(english.keys), [], language)
            for (key, text) in translated {
                XCTAssertFalse(text.isEmpty, "\(language): \(key)")
                XCTAssertEqual(placeholders(text), placeholders(key), "\(language): \(key)")
            }
        }
    }

    func testEveryTaglineIsTranslated() throws {
        let english = try texts("en")
        let german = try texts("de")
        for pack in CharacterPack.cast {
            XCTAssertEqual(english[pack.tagline], pack.tagline)
            XCTAssertNotEqual(german[pack.tagline], pack.tagline)
        }
    }

    /// The companion can be a girl or a boy, so no text says "she" or "he".
    func testNoEnglishTextGivesTheCompanionAGender() throws {
        let gendered = /\b(she|her|hers|herself|he|him|his|himself)\b/.ignoresCase()
        for text in try texts("en").values {
            XCTAssertNil(text.firstMatch(of: gendered), text)
        }
        for (key, value) in Bundle.main.infoDictionary ?? [:] where key.hasSuffix("UsageDescription") {
            XCTAssertNil((value as? String)?.firstMatch(of: gendered), key)
        }

        // Texts that aren't translated yet are only in the source.
        let source = URL(filePath: #filePath).deletingLastPathComponent().deletingLastPathComponent().appending(path: "Scowld")
        let files = try XCTUnwrap(FileManager.default.enumerator(at: source, includingPropertiesForKeys: nil))
        for case let file as URL in files where file.pathExtension == "swift" {
            for quoted in try String(contentsOf: file, encoding: .utf8).matches(of: /"[^"\n]*"/) {
                XCTAssertNil(quoted.0.firstMatch(of: gendered), "\(file.lastPathComponent): \(quoted.0)")
            }
        }
    }
}
