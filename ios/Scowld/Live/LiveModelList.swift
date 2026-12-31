import Foundation

/// Which models each provider offers. The lists in the app can be replaced by newer ones from
/// the website (web/public/ai-models/v1.json), so a new or retired model needs no app update.
/// A new list is used from the next launch, never during a conversation.
nonisolated struct LiveModelList: Decodable, Equatable, Sendable {
    struct Entry: Decodable, Equatable, Sendable {
        /// The first one is what new users get.
        let models: [String]
        /// Models the provider has switched off, and what a saved choice moves to.
        var retired: [String: String]?
    }

    let revision: Int
    let providers: [String: Entry]

    /// The edition of the lists in `AIProvider`. Raise it with every change there and in the
    /// website's file, which has to be the same.
    static let builtInRevision = 2026123101
    static let nextCheckKey = "live_model_list_next_check"
    static let maxBytes = 64 * 1_024
    private static let address = URL(string: "https://scowld.xyz/ai-models/v1.json")!
    private static var file: URL { .applicationSupportDirectory.appending(path: "ai-models.json") }

    /// What this launch uses: nil means the lists in the app.
    static let current: LiveModelList? = ScowldTestEnvironment.isRunningTests ? nil : saved()

    static func entry(for provider: AIProvider) -> Entry? {
        provider == .local ? nil : current?.providers[provider.rawValue]
    }

    /// A list that's newer than the app's and usable from start to end, or nil. Only model
    /// names can change: where a key is sent never does.
    static func usable(_ data: Data, newerThan revision: Int = builtInRevision) -> LiveModelList? {
        guard data.count <= maxBytes, let list = try? JSONDecoder().decode(Self.self, from: data), list.revision > revision else { return nil }
        for entry in list.providers.values {
            let retired = entry.retired ?? [:]
            guard !entry.models.isEmpty, entry.models.count <= 40, Set(entry.models).count == entry.models.count,
                  (entry.models + retired.keys).allSatisfy(isModelName),
                  retired.allSatisfy({ !entry.models.contains($0.key) && entry.models.contains($0.value) }) else { return nil }
        }
        return list
    }

    private static func isModelName(_ text: String) -> Bool {
        text.count <= 120 && text.wholeMatch(of: /[A-Za-z0-9][A-Za-z0-9._:\-]*/) != nil
    }

    private static func saved() -> LiveModelList? {
        (try? Data(contentsOf: file)).flatMap { usable($0) }
    }

    /// Looks for a newer list a day after the last answer, or an hour after a failure.
    static func checkIfDue(defaults: UserDefaults = .standard) async {
        guard !ScowldTestEnvironment.isRunningTests else { return }
        let now = Date.now.timeIntervalSince1970
        // Further ahead than a day means the clock was moved back.
        let wait = defaults.double(forKey: nextCheckKey) - now
        guard wait <= 0 || wait > 86_400 else { return }
        defaults.set(now + 3_600, forKey: nextCheckKey)
        let request = URLRequest(url: address, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        guard let (data, response) = try? await URLSession(configuration: .ephemeral).data(for: request),
              (response as? HTTPURLResponse)?.statusCode == 200, response.url?.host() == address.host() else { return }
        if usable(data, newerThan: max(builtInRevision, saved()?.revision ?? 0)) != nil {
            try? FileManager.default.createDirectory(at: .applicationSupportDirectory, withIntermediateDirectories: true)
            guard (try? data.write(to: file, options: .atomic)) != nil else { return }
        }
        defaults.set(now + 86_400, forKey: nextCheckKey)
    }
}
