import XCTest
@testable import Scowld

/// The app's side of the companion page: its files, what it is told and what it reports.
/// How the character moves is tested in /companion ("npm test"). No web view starts here: on CI that
/// takes up to 30 seconds and stalls the tests after it.
@MainActor
final class CompanionTests: XCTestCase {
    private func cleanDefaults() {
        let defaults = DefaultsSnapshot()
        defaults.clear()
        addTeardownBlock { @MainActor in defaults.restore() }
    }

    private func address(_ path: String) -> URL {
        URL(string: "\(CompanionFiles.scheme)://companion/\(path)")!
    }

    func testThePageAndEveryModelAreInTheApp() throws {
        for path in ["index.html", "companion.js", "idle.vrma", "licenses.txt"] + CharacterPack.defaultPacks.map({ "vrm/\($0.id).vrm" }) {
            let file = try XCTUnwrap(CompanionFiles.file(for: address(path)), path)
            XCTAssertGreaterThan(try Data(contentsOf: file, options: .mappedIfSafe).count, 100, path)
        }
        XCTAssertEqual(CompanionFiles.type(of: address("index.html")), "text/html; charset=utf-8")
        XCTAssertEqual(CompanionFiles.type(of: address("companion.js")), "text/javascript; charset=utf-8")
        XCTAssertEqual(CompanionFiles.type(of: address("vrm/bella.vrm")), "model/gltf-binary")
    }

    func testNothingElseIsServed() {
        XCTAssertNil(CompanionFiles.file(for: address("missing.js")))
        XCTAssertNil(CompanionFiles.file(for: address("../Info.plist")))
        XCTAssertNil(CompanionFiles.file(for: address("%2e%2e/Info.plist")))
        XCTAssertNil(CompanionFiles.file(for: URL(string: "\(CompanionFiles.scheme)://elsewhere/index.html")!))
        XCTAssertNil(CompanionFiles.file(for: URL(string: "https://companion/index.html")!))
    }

    func testThePageNeverLeadsAnywhereElse() {
        XCTAssertTrue(Companion.allows(CompanionFiles.page))
        for url in ["https://scowld.xyz", "about:blank", "\(CompanionFiles.scheme)://companion/licenses.txt"] {
            XCTAssertFalse(Companion.allows(URL(string: url)), url)
        }
        XCTAssertFalse(Companion.allows(nil))
    }

    /// The page may only load its own files, whatever its code does.
    func testThePageCannotReachTheNetwork() throws {
        let file = try XCTUnwrap(CompanionFiles.file(for: CompanionFiles.page))
        let html = try String(contentsOf: file, encoding: .utf8)
        let policy = try XCTUnwrap(html.firstMatch(of: /Content-Security-Policy" content="([^"]+)"/)).output.1
        XCTAssertTrue(policy.hasPrefix("default-src 'none'"))
        XCTAssertFalse(policy.contains("http"))
        XCTAssertFalse(policy.contains("*"))
    }

    func testEventsReachThePageAsJSON() {
        let chunk = LipSyncChunk(delay: 0.25, step: 0.02, levels: [0.1234, 0.5])
        let expected: [(CompanionEvent, String)] = [
            (.phase(.connecting), #"{"phase":"connecting"}"#),
            (.speaking(true), #"{"speaking":true}"#),
            (.says("Hi!"), #"{"says":"Hi!"}"#),
            (.hears("How are you?"), #"{"hears":"How are you?"}"#),
            (.lips(chunk), #"{"delay":0.25,"lips":[0.123,0.5],"step":0.02}"#),
            (.interrupted, #"{"interrupted":true}"#),
        ]
        for (event, json) in expected {
            XCTAssertEqual(Companion.script(for: event), "window.scowld?.tell(\(json));")
        }
    }

    func testSpokenWordsCannotBreakOutOfTheirString() throws {
        let hostile = "\"}); alert('x'); //\\\n\u{2028}</script>"
        let script = try XCTUnwrap(Companion.script(for: .says(hostile)))
        let json = script.dropFirst("window.scowld?.tell(".count).dropLast(");".count)
        let decoded = try JSONSerialization.jsonObject(with: Data(json.utf8)) as? [String: String]
        XCTAssertEqual(decoded, ["says": hostile])
    }

    func testTheConfigNamesTheChosenCharacter() {
        cleanDefaults()
        XCTAssertEqual(Companion.configScript(), #"window.scowldConfig = {"character":"bella","name":"Bella"};"#)
        CharacterPack.defaultPacks[1].select()
        UserDefaults.standard.set("Iris", forKey: "character_name")
        XCTAssertEqual(Companion.configScript(), #"window.scowldConfig = {"character":"ciel","name":"Iris"};"#)
    }

    func testThePageReportsWhenSheIsOnScreen() {
        let companion = Companion()
        XCTAssertFalse(companion.isReady)
        companion.received("junk")
        companion.received(["problem": "something broke"])
        XCTAssertFalse(companion.isReady)
        companion.received(["ready": true])
        XCTAssertTrue(companion.isReady)
    }
}
