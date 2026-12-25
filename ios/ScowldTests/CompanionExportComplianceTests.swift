import XCTest
@testable import Scowld

/// Scowld declares that it uses no non-exempt encryption
/// (ITSAppUsesNonExemptEncryption = NO): only HTTPS, the Keychain and Apple's system
/// crypto. The companion page bundles third-party JavaScript, so this checks that none of
/// it brings encryption code along. See store/README.md, "Export compliance".
final class CompanionExportComplianceTests: XCTestCase {
    func testTheAppDeclaresNoNonExemptEncryption() {
        XCTAssertEqual(Bundle.main.object(forInfoDictionaryKey: "ITSAppUsesNonExemptEncryption") as? Bool, false)
    }

    func testThePageShipsNoEncryptionLibrary() throws {
        let folder = try XCTUnwrap(CompanionFiles.folder, "companion.bundle is missing from the app")
        let files = try XCTUnwrap(FileManager.default.enumerator(at: folder, includingPropertiesForKeys: nil))
        let scripts = files.compactMap { $0 as? URL }.filter { ["js", "html"].contains($0.pathExtension) }
        XCTAssertEqual(Set(scripts.map(\.lastPathComponent)), ["companion.js", "index.html"])

        let cipherCode = try NSRegularExpression(pattern: [
            #"createCipher"#, #"createDecipher"#, #"getCiphers"#, #"aes-(128|192|256)-"#, #"des-ede"#,
            #"DiffieHellman"#, #"createECDH"#, #"secp256k1"#, #"publicEncrypt"#, #"privateDecrypt"#,
            #"pbkdf2"#, #"EVP_BytesToKey"#, #"MillerRabin"#,
            #"subtle\.(encrypt|decrypt|wrapKey|unwrapKey|deriveKey|deriveBits)"#,
        ].joined(separator: "|"))
        for script in scripts {
            let text = try String(contentsOf: script, encoding: .utf8)
            let match = cipherCode.firstMatch(in: text, range: NSRange(text.startIndex..., in: text))
            XCTAssertNil(match, "\(script.lastPathComponent) contains encryption code")
        }
    }
}
