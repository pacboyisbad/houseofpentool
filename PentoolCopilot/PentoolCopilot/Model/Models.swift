import Foundation
import SwiftData

enum Speaker: String, Codable, Sendable {
    case you, client
    var label: String { self == .you ? "You" : "Client" }
}

struct Segment: Codable, Identifiable, Hashable, Sendable {
    var id = UUID()
    var speaker: Speaker
    var text: String
    var start: TimeInterval   // seconds since call start
    var end: TimeInterval
}

/// A reusable bundle of everything the copilot may answer from.
@Model
final class MeetingPack {
    var name: String = ""
    var clientName: String = ""
    var deckText: String = ""
    var deckFileNames: [String] = []
    var script: String = ""
    var pricing: String = ""
    var notes: String = ""
    var createdAt: Date = Date()

    init(name: String = "New meeting", clientName: String = "") {
        self.name = name
        self.clientName = clientName
    }

    /// The text placed (and cached) in the system prompt.
    var promptText: String {
        """
        <client>\(clientName)</client>
        <meeting>\(name)</meeting>
        <deck>
        \(deckText)
        </deck>
        <script>
        \(script)
        </script>
        <pricing_and_terms>
        \(pricing)
        </pricing_and_terms>
        <notes>
        \(notes)
        </notes>
        """
    }
}

/// One finished call: transcript plus wrap-up.
@Model
final class Meeting {
    var title: String = ""
    var date: Date = Date()
    var duration: TimeInterval = 0
    var transcriptData: Data = Data()
    var wrapUpData: Data?
    var packSnapshot: String = ""

    init(title: String, date: Date, packSnapshot: String) {
        self.title = title
        self.date = date
        self.packSnapshot = packSnapshot
    }

    var transcript: [Segment] {
        get { (try? JSONDecoder().decode([Segment].self, from: transcriptData)) ?? [] }
        set { transcriptData = (try? JSONEncoder().encode(newValue)) ?? Data() }
    }

    var wrapUp: WrapUp? {
        get { wrapUpData.flatMap { try? JSONDecoder().decode(WrapUp.self, from: $0) } }
        set { wrapUpData = newValue.flatMap { try? JSONEncoder().encode($0) } }
    }
}

struct WrapUp: Codable, Sendable {
    struct ChecklistItem: Codable, Sendable, Hashable { var question: String; var answered: Bool; var answer: String? }
    struct NextStep: Codable, Sendable, Hashable { var owner: String; var action: String; var date: String? }
    var summary: [String]
    var decisions: [String]
    var package_chosen: String?
    var open_questions: [String]
    var checklist: [ChecklistItem]
    var next_steps: [NextStep]
    var email_subject: String
    var email_body: String
}
