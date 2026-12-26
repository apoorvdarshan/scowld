import SwiftUI
import WebKit
import os

private let logger = Logger(subsystem: "com.apoorvdarshan.Scowld", category: "Companion")

// MARK: - What the companion is told

/// Something in the conversation the companion on screen reacts to.
enum CompanionEvent {
    case phase(LiveConversation.Phase)
    /// Whether the reply can be heard.
    case speaking(Bool)
    /// The next words of the reply.
    case says(String)
    /// Everything the user has said so far in this turn.
    case hears(String)
    /// How loud the next part of the reply is, for the mouth.
    case lips(LipSyncChunk)
    /// The user spoke over the reply.
    case interrupted

    /// The same as the page expects it (see `tell` in /companion/src/companion.js).
    var message: [String: Any] {
        switch self {
        case .phase(let phase): ["phase": phase.rawValue]
        case .speaking(let speaking): ["speaking": speaking]
        case .says(let text): ["says": text]
        case .hears(let text): ["hears": text]
        case .lips(let chunk): [
            "lips": chunk.levels.map { (Double($0) * 1000).rounded() / 1000 },
            "delay": (chunk.delay * 1000).rounded() / 1000,
            "step": chunk.step,
        ]
        case .interrupted: ["interrupted": true]
        }
    }
}

// MARK: - The companion

/// The animated character on the chat screen. It is a web page that ships inside the app
/// (its source is in /companion). The app tells it what happens in the conversation, and
/// the page decides how the character moves, looks and reacts. Nothing is loaded from a network.
@MainActor
@Observable
final class Companion: NSObject {
    /// The character is on screen and moving.
    private(set) var isReady = false

    @ObservationIgnored private(set) lazy var webView = makeWebView()
    @ObservationIgnored private var shownConfig = ""
    @ObservationIgnored private var phase = LiveConversation.Phase.idle
    @ObservationIgnored private var settingsObserver: NSObjectProtocol?

    deinit {
        if let settingsObserver {
            NotificationCenter.default.removeObserver(settingsObserver)
        }
    }

    func tell(_ event: CompanionEvent) {
        if case .phase(let phase) = event { self.phase = phase }
        run(event)
    }

    private func run(_ event: CompanionEvent) {
        guard let script = Self.script(for: event) else { return }
        webView.evaluateJavaScript(script)
    }

    /// Loads the page again when another character or name was chosen.
    private func showSelectedCharacter() {
        let config = Self.configScript()
        guard config != shownConfig else { return }
        shownConfig = config
        let content = webView.configuration.userContentController
        content.removeAllUserScripts()
        content.addUserScript(WKUserScript(source: config, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        isReady = false
        webView.reload()
    }

    // MARK: Scripts

    /// JSON is valid JavaScript, so nothing said or typed can break out of its string.
    static func script(for event: CompanionEvent) -> String? {
        json(event.message).map { "window.scowld?.tell(\($0));" }
    }

    /// What the page needs before it loads: which character, and what the user calls them.
    static func configScript() -> String {
        let config = ["character": CharacterPack.selected.id, "name": CharacterPack.resolveCharacterName()]
        return "window.scowldConfig = \(json(config) ?? "{}");"
    }

    static func json(_ value: [String: Any]) -> String? {
        guard let data = try? JSONSerialization.data(withJSONObject: value, options: .sortedKeys) else { return nil }
        return String(decoding: data, as: UTF8.self)
    }

    // MARK: Web view

    private func makeWebView() -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent() // the page stores nothing
        configuration.setURLSchemeHandler(CompanionFiles(), forURLScheme: CompanionFiles.scheme)
        configuration.userContentController.add(MessageRelay(self), name: "companion")
        shownConfig = Self.configScript()
        configuration.userContentController.addUserScript(
            WKUserScript(source: shownConfig, injectionTime: .atDocumentStart, forMainFrameOnly: true)
        )

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.isOpaque = false
        webView.backgroundColor = .black
        webView.underPageBackgroundColor = .black
        webView.allowsLinkPreview = false
        // The page turns the camera around the character itself.
        webView.scrollView.isScrollEnabled = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        if #available(iOS 26.0, *) {
            // The place reaches the edges of the screen, without a shaded band behind the title.
            webView.scrollView.topEdgeEffect.isHidden = true
            webView.scrollView.bottomEdgeEffect.isHidden = true
        }
        webView.navigationDelegate = self
        #if DEBUG
        webView.isInspectable = true
        #endif
        webView.load(URLRequest(url: CompanionFiles.page))
        settingsObserver = NotificationCenter.default.addObserver(forName: .scowldSettingsChanged, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated { self?.showSelectedCharacter() }
        }
        return webView
    }

    /// Handles a message from the page: `{ready: true, after: 900}` or `{problem: "…"}`.
    func received(_ message: Any) {
        guard let message = message as? [String: Any] else { return }
        if let problem = message["problem"] as? String {
            logger.error("The page reported: \(problem, privacy: .public)")
        }
        if message["ready"] as? Bool == true {
            logger.info("On screen after \(message["after"] as? Int ?? 0) ms")
            isReady = true
            // The page may have been loaded again in the middle of a conversation.
            if phase != .idle { run(.phase(phase)) }
            actOutPreviewScene()
        }
    }
}

extension Companion {
    /// Plays the conversation named on the command line, in Debug simulator builds.
    private func actOutPreviewScene() {
        let scene = ScowldTestEnvironment.previewScene, start = ContinuousClock.now
        guard !scene.isEmpty else { return }
        Task {
            for (at, told) in scene {
                try? await Task.sleep(until: start + .seconds(at), clock: .continuous)
                _ = try? await webView.evaluateJavaScript("window.scowld.tell(\(told));")
            }
        }
    }
}

/// The content controller keeps its handlers alive, so it must not hold on to the companion.
private final class MessageRelay: NSObject, WKScriptMessageHandler {
    private weak var companion: Companion?

    init(_ companion: Companion) {
        self.companion = companion
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        companion?.received(message.body)
    }
}

extension Companion: WKNavigationDelegate {
    /// The page never leads anywhere else.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
        Self.allows(action.request.url) ? .allow : .cancel
    }

    static func allows(_ url: URL?) -> Bool {
        url == CompanionFiles.page
    }

    /// iOS ends web processes when memory runs low.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        logger.info("The page was ended by the system, loading it again")
        isReady = false
        webView.reload()
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        logger.error("The page could not be loaded: \(error.localizedDescription, privacy: .public)")
    }
}

// MARK: - The page's files

/// Hands the page its files straight from the app.
final class CompanionFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "scowld-app"
    static let page = URL(string: "\(scheme)://companion/index.html")!
    static var folder: URL? { Bundle.main.url(forResource: "companion", withExtension: "bundle") }

    /// The bundled file for one of the page's addresses.
    static func file(for url: URL) -> URL? {
        guard url.scheme == scheme, url.host() == page.host(), let folder = folder?.standardizedFileURL else { return nil }
        let file = folder.appending(path: url.path(percentEncoded: false)).standardizedFileURL
        guard file.path.hasPrefix(folder.path + "/"), FileManager.default.fileExists(atPath: file.path) else { return nil }
        return file
    }

    static func type(of file: URL) -> String {
        switch file.pathExtension {
        case "html": "text/html; charset=utf-8"
        case "js": "text/javascript; charset=utf-8"
        case "vrm", "vrma": "model/gltf-binary"
        default: "application/octet-stream"
        }
    }

    func webView(_ webView: WKWebView, start task: any WKURLSchemeTask) {
        guard let url = task.request.url, let file = Self.file(for: url),
              let data = try? Data(contentsOf: file, options: .mappedIfSafe),
              let response = HTTPURLResponse(
                  url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                  headerFields: ["Content-Type": Self.type(of: file), "Content-Length": String(data.count)]
              )
        else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: any WKURLSchemeTask) {}
}

// MARK: - SwiftUI

struct CompanionView: UIViewRepresentable {
    let companion: Companion

    func makeUIView(context: Context) -> WKWebView { companion.webView }
    func updateUIView(_ webView: WKWebView, context: Context) {}
}
