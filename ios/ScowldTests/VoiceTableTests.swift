import XCTest
@testable import Scowld

/// The models and voices each provider offers.
final class VoiceTableTests: XCTestCase {
    func testEveryProviderNamesEachVoiceOnce() {
        for provider in AIProvider.allCases {
            XCTAssertFalse(provider.voices.isEmpty, provider.rawValue)
            XCTAssertEqual(Set(provider.voices.map(\.id)).count, provider.voices.count, provider.rawValue)
            XCTAssertEqual(Set(provider.voices.map(\.name)).count, provider.voices.count, "\(provider.rawValue) shows a name twice")
        }
    }

    func testTheBestVoiceComesFirst() {
        let expected: [AIProvider: String] = [
            .gemini: "Leda", .openai: "marin", .openaiLive: "marin", .qwen: "Tina", .qwenLive: "zhixia", .nova: "tiffany",
            .meta: "jade", .elevenlabs: "OZ0L6eISlOejga3XjDFt", .xai: "ara", .lfm: "female",
        ]
        for provider in AIProvider.allCases {
            XCTAssertEqual(provider.defaultVoice, expected[provider], provider.rawValue)
        }
    }

    /// ElevenLabs' Default voices, such as Sarah, stop working on December 31, 2026.
    func testElevenLabsOffersVoicesThatStay() {
        XCTAssertEqual(AIProvider.elevenlabs.voices.map(\.name), ["Talia", "Jade", "Maisie"])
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
