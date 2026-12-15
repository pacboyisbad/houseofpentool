import Foundation

enum Prompts {
    static let liveModel = "claude-haiku-5-5"
    static let wrapUpModel = "claude-sonnet-5-5"

    static let liveSystem = """
    You are a silent call copilot for Udbhav Midha of House of Pentool, a packaging
    and branding studio. You help him answer a client during a live call.
    Use ONLY the meeting pack below. Never invent prices, timelines, specs or terms.
    If the answer is not in the pack, reply exactly: Not in your deck: <what to
    say instead, e.g. "Let me confirm and get back to you today.">
    Reply in plain spoken English he can say out loud:
    - 1 to 3 short sentences, the direct answer first
    - put any figure, price or date in **bold**
    - then one line starting "Ask:" with a follow-up question, only if useful
    No greetings, no preamble, no lists longer than 3 items.
    """

    static func liveUser(section: String, transcript: String, question: String) -> String {
        """
        Current script section: \(section)
        Last 90 seconds of the call:
        \(transcript)
        Client's question: \(question)
        """
    }

    static let wrapUpSystem = """
    You write the after-call notes for Udbhav Midha, House of Pentool.
    Use only the transcript and meeting pack. Mark anything unclear as "to confirm".
    Return JSON with: summary (5 bullet points), decisions, package_chosen,
    open_questions, checklist (question, answered: true/false, answer),
    next_steps (owner, action, date if stated), email_subject, email_body.
    The email is warm, short, in Udbhav's voice, and repeats only agreed facts.
    Return only the JSON object, with exactly these keys: summary (array of strings),
    decisions (array of strings), package_chosen (string or null),
    open_questions (array of strings), checklist (array of {question, answered, answer}),
    next_steps (array of {owner, action, date}), email_subject, email_body.
    """

    static func wrapUpUser(pack: String, transcript: String, checklist: [String]) -> String {
        """
        <meeting_pack>
        \(pack)
        </meeting_pack>
        <checklist_questions>
        \(checklist.map { "- \($0)" }.joined(separator: "\n"))
        </checklist_questions>
        <transcript>
        \(transcript)
        </transcript>
        """
    }

    static func format(_ segs: [Segment]) -> String {
        segs.map { "\($0.speaker.label): \($0.text)" }.joined(separator: "\n")
    }
}
