import XCTest
@testable import Scowld

/// The models and voices each provider offers.
final class VoiceTableTests: XCTestCase {
    func testEveryHostedProviderOffersVoicesOfBothGenders() {
        for provider in AIProvider.allCases where provider != .lfm {
            for gender: VoiceGender in [.female, .male] {
                let voices = provider.voices(for: gender)
                XCTAssertFalse(voices.isEmpty, provider.rawValue)
                XCTAssertTrue(voices.allSatisfy { $0.gender == gender }, provider.rawValue)
                XCTAssertEqual(provider.defaultVoice(for: gender), voices.first?.id, provider.rawValue)
            }
            XCTAssertEqual(provider.defaultVoice, provider.defaultVoice(for: .female), provider.rawValue)
            XCTAssertEqual(Set(provider.voices.map(\.name)).count, provider.voices.count, "\(provider.rawValue) shows a name twice")
        }
        // LFM3 converses in one voice, so a male character gets that one.
        XCTAssertEqual(AIProvider.lfm.voices.map(\.gender), [.female])
        XCTAssertEqual(AIProvider.lfm.defaultVoice(for: .male), "female")
    }

    func testTheBestVoiceOfEachGenderComesFirst() {
        let expected: [(AIProvider, female: String, male: String)] = [
            (.gemini, "Leda", "Achird"),
            (.openai, "marin", "cedar"),
            (.openaiLive, "marin", "meridian"),
            (.qwen, "Tina", "Andre"),
            (.nova, "tiffany", "matthew"),
            (.meta, "jade", "autumn"),
            (.elevenlabs, "OZ0L6eISlOejga3XjDFt", "7QN34D2r3hCNwbOYIeK0"),
            (.xai, "ara", "rex"),
        ]
        for (provider, female, male) in expected {
            XCTAssertEqual(provider.defaultVoice(for: .female), female, provider.rawValue)
            XCTAssertEqual(provider.defaultVoice(for: .male), male, provider.rawValue)
        }
    }

    /// ElevenLabs' Default voices, such as Sarah, stop working on December 31, 2026.
    func testElevenLabsOffersVoicesThatStay() {
        XCTAssertEqual(AIProvider.elevenlabs.voices.map(\.name), ["Talia", "Jade", "Maisie", "Warren", "Eddie", "Caleb"])
        XCTAssertFalse(AIProvider.elevenlabs.voices.contains { $0.id == "EXAVITQu4vr4xnSDxMaL" })
    }

    func testRetiredModelsLeadToCurrentOnes() {
        for provider in AIProvider.allCases {
            for (retired, successor) in provider.retiredModels {
                XCTAssertFalse(provider.availableModels.contains(retired), retired)
                XCTAssertTrue(provider.availableModels.contains(successor), successor)
            }
        }
    }
}
