import Foundation

/// Minimal Anthropic Messages API client with streaming and prompt caching.
struct ClaudeClient: Sendable {
    let apiKey: String
    private let url = URL(string: "https://api.anthropic.com/v1/messages")!

    enum ClientError: LocalizedError {
        case http(Int, String), noKey
        var errorDescription: String? {
            switch self {
            case .http(let c, let b): "Claude API error \(c): \(b.prefix(300))"
            case .noKey: "Add your Anthropic API key in Settings."
            }
        }
    }

    /// System = instructions + cached meeting pack block.
    private func body(model: String, maxTokens: Int, system: String, pack: String, user: String, stream: Bool) -> Data {
        let json: [String: Any] = [
            "model": model,
            "max_tokens": maxTokens,
            "stream": stream,
            "system": [
                ["type": "text", "text": system],
                ["type": "text", "text": "<meeting_pack>\n\(pack)\n</meeting_pack>", "cache_control": ["type": "ephemeral"]],
            ],
            "messages": [["role": "user", "content": user]],
        ]
        return try! JSONSerialization.data(withJSONObject: json)
    }

    private func request(_ body: Data) -> URLRequest {
        var r = URLRequest(url: url)
        r.httpMethod = "POST"
        r.setValue(apiKey, forHTTPHeaderField: "x-api-key")
        r.setValue("2023-06-01", forHTTPHeaderField: "anthropic-version")
        r.setValue("application/json", forHTTPHeaderField: "content-type")
        r.httpBody = body
        r.timeoutInterval = 60
        return r
    }

    /// Streams text deltas. Cancelling the consuming Task cancels the HTTP stream.
    func stream(model: String, maxTokens: Int, system: String, pack: String, user: String) -> AsyncThrowingStream<String, Error> {
        let req = request(body(model: model, maxTokens: maxTokens, system: system, pack: pack, user: user, stream: true))
        return AsyncThrowingStream { cont in
            let task = Task {
                do {
                    let (bytes, resp) = try await URLSession.shared.bytes(for: req)
                    if let h = resp as? HTTPURLResponse, h.statusCode != 200 {
                        var b = ""; for try await l in bytes.lines { b += l }
                        throw ClientError.http(h.statusCode, b)
                    }
                    for try await line in bytes.lines {
                        guard line.hasPrefix("data:") else { continue }
                        let payload = Data(line.dropFirst(5).trimmingCharacters(in: .whitespaces).utf8)
                        guard let obj = try? JSONSerialization.jsonObject(with: payload) as? [String: Any] else { continue }
                        if obj["type"] as? String == "content_block_delta",
                           let d = obj["delta"] as? [String: Any], let t = d["text"] as? String { cont.yield(t) }
                        if obj["type"] as? String == "error" {
                            throw ClientError.http(0, String(data: payload, encoding: .utf8) ?? "")
                        }
                    }
                    cont.finish()
                } catch { cont.finish(throwing: error) }
            }
            cont.onTermination = { _ in task.cancel() }
        }
    }

    func complete(model: String, maxTokens: Int, system: String, pack: String, user: String) async throws -> String {
        let req = request(body(model: model, maxTokens: maxTokens, system: system, pack: pack, user: user, stream: false))
        let (data, resp) = try await URLSession.shared.data(for: req)
        guard let h = resp as? HTTPURLResponse, h.statusCode == 200 else {
            throw ClientError.http((resp as? HTTPURLResponse)?.statusCode ?? 0, String(data: data, encoding: .utf8) ?? "")
        }
        let obj = try JSONSerialization.jsonObject(with: data) as? [String: Any]
        let blocks = obj?["content"] as? [[String: Any]] ?? []
        return blocks.compactMap { $0["text"] as? String }.joined()
    }
}
