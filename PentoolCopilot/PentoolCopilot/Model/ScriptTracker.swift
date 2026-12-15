import Foundation

struct ScriptSection: Identifiable, Hashable, Sendable {
    let id: Int
    var title: String
    var minutes: Double?          // "## Intro (3 min)"
    var sayLines: [String] = []
    var asks: [String] = []
    var body: [String] = []       // every line, for matching
}

/// Parses the markdown script and follows the call locally (no API).
struct ScriptTracker: Sendable {
    private(set) var sections: [ScriptSection] = []
    var currentIndex = 0
    private(set) var offScript = false
    private(set) var askedQuestions: Set<String> = []
    var sectionStartedAt: Date = Date()

    init(script: String = "") { sections = Self.parse(script) }

    static func parse(_ script: String) -> [ScriptSection] {
        var out: [ScriptSection] = []
        for raw in script.components(separatedBy: .newlines) {
            let line = raw.trimmingCharacters(in: .whitespaces)
            if line.hasPrefix("## ") {
                var title = String(line.dropFirst(3))
                var minutes: Double?
                if let r = title.range(of: #"\((\d+(\.\d+)?)\s*min[a-z]*\)"#, options: .regularExpression) {
                    minutes = Double(title[r].filter { $0.isNumber || $0 == "." })
                    title.removeSubrange(r)
                }
                out.append(ScriptSection(id: out.count, title: title.trimmingCharacters(in: .whitespaces), minutes: minutes))
                continue
            }
            guard !line.isEmpty else { continue }
            if out.isEmpty { out.append(ScriptSection(id: 0, title: "Opening")) }
            var s = out.removeLast()
            if line.lowercased().hasPrefix("ask:") {
                s.asks.append(line.dropFirst(4).trimmingCharacters(in: .whitespaces))
            } else if let q = Self.quoted(line) {
                s.sayLines.append(q)
            }
            s.body.append(line)
            out.append(s)
        }
        return out
    }

    private static func quoted(_ line: String) -> String? {
        let quotes: Set<Character> = ["\"", "“", "”"]
        guard let f = line.first, quotes.contains(f), line.count > 2 else { return nil }
        return String(line.dropFirst().filter { !quotes.contains($0) })
    }

    static let stopWords: Set<String> = ["the","a","an","and","or","but","to","of","in","on","for","with","at","by","is","are","was","were","be","it","this","that","so","we","you","i","our","your","my","me","us","they","them","as","do","does","have","has","just","about","from","can","will","would","if","its","it's","im","i'm","we're","you're","um","uh","like","yeah","okay","ok"]

    static func contentWords(_ s: String) -> [String] {
        s.lowercased()
            .components(separatedBy: CharacterSet.alphanumerics.inverted)
            .filter { $0.count > 1 && !stopWords.contains($0) }
    }

    private func score(_ words: [String], _ section: ScriptSection) -> Double {
        guard !words.isEmpty else { return 0 }
        let vocab = Set((section.body + [section.title]).flatMap(Self.contentWords))
        return Double(words.filter(vocab.contains).count) / Double(words.count)
    }

    var current: ScriptSection? { sections.indices.contains(currentIndex) ? sections[currentIndex] : nil }

    /// Feed each final "You" segment.
    mutating func ingest(you text: String) {
        let words = Self.contentWords(text)
        // Track spoken Ask questions.
        for s in sections { for q in s.asks where !askedQuestions.contains(q) {
            let qw = Set(Self.contentWords(q))
            if qw.count >= 2, Double(qw.intersection(words).count) / Double(qw.count) >= 0.6 { askedQuestions.insert(q) }
        }}
        guard words.count >= 4, current != nil else { return }
        for step in 1...2 {
            let i = currentIndex + step
            guard sections.indices.contains(i) else { break }
            if score(words, sections[i]) >= 0.5 { jump(to: i); return }
        }
        offScript = score(words, sections[currentIndex]) < 0.2
    }

    mutating func jump(to i: Int) {
        guard sections.indices.contains(i) else { return }
        currentIndex = i; offScript = false; sectionStartedAt = Date()
    }

    var nextSayLine: String? {
        guard let c = current else { return nil }
        return c.sayLines.first ?? sections.dropFirst(currentIndex + 1).first?.sayLines.first
    }

    var nextAsk: String? {
        sections.dropFirst(currentIndex).flatMap(\.asks).first { !askedQuestions.contains($0) }
    }

    var unaskedQuestions: [String] { sections.flatMap(\.asks).filter { !askedQuestions.contains($0) } }

    var timeLeftInSection: TimeInterval? {
        guard let m = current?.minutes else { return nil }
        return m * 60 - Date().timeIntervalSince(sectionStartedAt)
    }
}
