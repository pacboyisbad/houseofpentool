import Foundation
import PDFKit

enum DeckReader {
    /// Extracts text from PDFs (page by page) or reads .md/.txt.
    static func text(from url: URL) -> String? {
        switch url.pathExtension.lowercased() {
        case "pdf":
            guard let doc = PDFDocument(url: url) else { return nil }
            return (0..<doc.pageCount).compactMap { i in
                doc.page(at: i)?.string.map { "--- \(url.lastPathComponent) slide \(i + 1) ---\n\($0)" }
            }.joined(separator: "\n")
        case "md", "txt", "markdown":
            return try? String(contentsOf: url, encoding: .utf8)
        default: return nil
        }
    }
}
