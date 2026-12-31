import Foundation

/// Asks a provider which live models an API key can use, so Settings can offer
/// more than the built-in list. A failure just leaves the built-in list.
nonisolated enum LiveModelCatalog {
    static func request(for provider: AIProvider, apiKey: String) -> URLRequest? {
        switch provider {
        case .gemini:
            var components = URLComponents(string: "https://generativelanguage.googleapis.com/v1beta/models")!
            components.queryItems = [URLQueryItem(name: "pageSize", value: "1000")]
            var request = URLRequest(url: components.url!)
            // The key goes in a header, never the URL, so it cannot end up in logged URLs.
            request.setValue(apiKey, forHTTPHeaderField: "x-goog-api-key")
            return request
        case .openai, .openaiLive:
            var request = URLRequest(url: URL(string: "https://api.openai.com/v1/models")!)
            request.setValue("Bearer \(apiKey)", forHTTPHeaderField: "Authorization")
            return request
        case .lfm, .qwen, .qwenLive, .nova: return nil
        case .elevenlabs:
            var request = URLRequest(url: URL(string: "https://api.elevenlabs.io/v1/models")!)
            request.setValue(apiKey, forHTTPHeaderField: "xi-api-key")
            return request
        case .xai:
            var request = URLRequest(url: URL(string: "https://api.x.ai/v1/models")!)
            request.setValue("Bearer \(apiKey)", forHTTPHeaderField: "Authorization")
            return request
        case .meta:
            var request = URLRequest(url: URL(string: "https://api.meta.ai/v1/models")!)
            request.setValue("Bearer \(apiKey)", forHTTPHeaderField: "Authorization")
            return request
        }
    }

    /// The live model IDs in a provider's model list.
    static func liveModels(in data: Data, for provider: AIProvider) -> [String] {
        if provider == .elevenlabs, let models = (try? JSONSerialization.jsonObject(with: data)) as? [[String: Any]] {
            return models.compactMap { $0["model_id"] as? String }.filter { $0.hasPrefix("eleven_realtime_") }.sorted()
        }
        guard let json = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] else { return [] }
        let ids: [String]
        switch provider {
        case .gemini:
            // Bidirectional streaming also serves robotics and world-generation models.
            let models = json["models"] as? [[String: Any]] ?? []
            ids = models.compactMap { model in
                guard let name = model["name"] as? String,
                      (model["supportedGenerationMethods"] as? [String])?.contains("bidiGenerateContent") == true else { return nil }
                return name.hasPrefix("models/") ? String(name.dropFirst("models/".count)) : name
            }
            // The duplex model only runs on another endpoint.
            .filter { $0.hasPrefix("gemini-") && ($0.contains("-live") || $0.contains("-native-audio")) && !$0.contains("-duplex") }
        case .openai:
            let models = json["data"] as? [[String: Any]] ?? []
            ids = models.compactMap { model in
                // OpenAI may still list models after announcing their shutdown.
                guard model["shutdown_date"] == nil || model["shutdown_date"] is NSNull else { return nil }
                return model["id"] as? String
            }
            .filter { $0.hasPrefix("gpt-realtime") || $0.hasPrefix("gpt-4o-realtime") || $0.hasPrefix("gpt-4o-mini-realtime") }
        case .openaiLive:
            ids = (json["data"] as? [[String: Any]] ?? []).compactMap { model in
                guard model["shutdown_date"] == nil || model["shutdown_date"] is NSNull, let id = model["id"] as? String, id.hasPrefix("gpt-live-"), id.dropFirst(9).first?.isNumber == true else { return nil }
                return id
            }
        case .lfm, .elevenlabs, .nova, .qwen, .qwenLive: return []
        case .xai:
            let models = (json["data"] ?? json["models"]) as? [[String: Any]] ?? []
            ids = models.compactMap { $0["id"] as? String }.filter { $0.hasPrefix("grok-voice") }
        case .meta:
            let models = json["data"] as? [[String: Any]] ?? []
            ids = models.compactMap { $0["id"] as? String }.filter { $0.hasPrefix("muse-realtime-voice") }
        }
        let retired = provider.retiredModels
        return Set(ids).filter { id in
            retired[id] == nil && !id.contains("transcri") && !id.contains("translat")
                && id != "gpt-realtime-whisper" && !id.hasPrefix("grok-voice-tts")
        }.sorted()
    }

    static func fetch(for provider: AIProvider, apiKey: String, session: URLSession = .shared) async throws -> [String] {
        guard let request = request(for: provider, apiKey: apiKey) else { return provider.availableModels }
        let (data, response) = try await session.data(for: request)
        if let http = response as? HTTPURLResponse, !(200..<300).contains(http.statusCode) {
            throw LiveSocketError.refused(statusCode: http.statusCode)
        }
        return liveModels(in: data, for: provider)
    }

    /// The built-in models first, then any others the key can use.
    static func merged(builtIn: [String], fetched: [String]) -> [String] {
        builtIn + fetched.filter { !builtIn.contains($0) }
    }
}
