import Foundation

enum QuestionDetector {
    static let questionWords: Set<String> = ["what","how","why","when","where","who","which","can","could","do","does","is","are","will","would","should"]
    static let topicWords = ["price","pricing","cost","costs","budget","quote","time","timeline","weeks","week","days","deadline","scope","include","includes","included","deliverable"]

    /// True if a final client phrase looks like a question worth answering.
    static func isQuestion(_ text: String) -> Bool {
        let t = text.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard t.split(separator: " ").count >= 2 else { return false }
        if t.hasSuffix("?") { return true }
        let first = t.split(whereSeparator: { !$0.isLetter }).first.map(String.init) ?? ""
        if questionWords.contains(first) { return true }
        return topicWords.contains { t.contains($0) }
    }
}
