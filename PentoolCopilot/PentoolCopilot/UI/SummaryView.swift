import SwiftUI
import SwiftData
import AppKit
import UniformTypeIdentifiers

struct SummaryView: View {
    @Environment(CallSession.self) private var session
    @Environment(\.modelContext) private var ctx
    @Query(sort: \Meeting.date, order: .reverse) private var meetings: [Meeting]
    @State private var selection: Meeting?

    var body: some View {
        NavigationSplitView {
            List(meetings, selection: $selection) { m in
                VStack(alignment: .leading) {
                    Text(m.title).font(.headline)
                    Text(m.date.formatted(date: .abbreviated, time: .shortened)).font(.caption).foregroundStyle(.secondary)
                }.tag(m)
            }
            .navigationSplitViewColumnWidth(min: 200, ideal: 230)
        } detail: {
            if let m = selection { detail(m) } else { ContentUnavailableView("No call selected", systemImage: "text.bubble") }
        }
        .onChange(of: session.finishedMeeting) { _, m in if let m { selection = m } }
        .onAppear { selection = session.finishedMeeting ?? meetings.first }
    }

    private func detail(_ m: Meeting) -> some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                HStack {
                    Text(m.title).font(.title2.bold())
                    Spacer()
                    Button("Export Markdown…") { export(m) }
                    Button("Delete meeting", role: .destructive) { ctx.delete(m); try? ctx.save(); selection = nil }
                }
                if session.isWrappingUp && session.finishedMeeting == m { ProgressView("Writing summary and email…") }
                if let w = m.wrapUp {
                    block("Summary", w.summary)
                    block("Decisions", w.decisions)
                    if let pkg = w.package_chosen { block("Package chosen", [pkg]) }
                    block("Open questions", w.open_questions)
                    GroupBox("Checklist") {
                        VStack(alignment: .leading, spacing: 4) {
                            ForEach(w.checklist, id: \.self) { c in
                                Label { Text(c.question + (c.answer.map { " — \($0)" } ?? "")) }
                                icon: { Image(systemName: c.answered ? "checkmark.circle.fill" : "circle").foregroundStyle(c.answered ? .green : .orange) }
                            }
                        }.frame(maxWidth: .infinity, alignment: .leading)
                    }
                    block("Next steps", w.next_steps.map { "\($0.owner): \($0.action)\($0.date.map { " (\($0))" } ?? "")" })
                    GroupBox {
                        VStack(alignment: .leading, spacing: 8) {
                            HStack { Text("Subject: \(w.email_subject)").bold(); Spacer(); copy(w.email_subject, "Copy subject") }
                            Text(w.email_body).textSelection(.enabled)
                            copy(w.email_body, "Copy email")
                        }.frame(maxWidth: .infinity, alignment: .leading)
                    } label: { Text("Follow-up email") }
                } else if !(session.isWrappingUp && session.finishedMeeting == m) {
                    Button("Write summary") { Task { await session.wrapUp(m) } }
                }
                GroupBox("Transcript") {
                    VStack(alignment: .leading, spacing: 3) {
                        ForEach(m.transcript) { s in
                            (Text("\(s.speaker.label): ").bold() + Text(s.text)).textSelection(.enabled)
                        }
                    }.frame(maxWidth: .infinity, alignment: .leading)
                }
            }
            .padding(20)
        }
    }

    private func block(_ title: String, _ items: [String]) -> some View {
        GroupBox(title) {
            VStack(alignment: .leading, spacing: 4) {
                if items.isEmpty { Text("—").foregroundStyle(.secondary) }
                ForEach(items, id: \.self) { Text("• " + $0).textSelection(.enabled) }
            }.frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    private func copy(_ s: String, _ label: String) -> some View {
        Button(label) { NSPasteboard.general.clearContents(); NSPasteboard.general.setString(s, forType: .string) }
    }

    private func export(_ m: Meeting) {
        var md = "# \(m.title)\n\n_\(m.date.formatted())_\n\n"
        if let w = m.wrapUp {
            func list(_ t: String, _ i: [String]) { md += "## \(t)\n\n" + i.map { "- \($0)" }.joined(separator: "\n") + "\n\n" }
            list("Summary", w.summary); list("Decisions", w.decisions)
            if let p = w.package_chosen { md += "## Package chosen\n\n\(p)\n\n" }
            list("Open questions", w.open_questions)
            list("Checklist", w.checklist.map { "[\($0.answered ? "x" : " ")] \($0.question)\($0.answer.map { " — \($0)" } ?? "")" })
            list("Next steps", w.next_steps.map { "\($0.owner): \($0.action)\($0.date.map { " (\($0))" } ?? "")" })
            md += "## Follow-up email\n\n**\(w.email_subject)**\n\n\(w.email_body)\n\n"
        }
        md += "## Transcript\n\n" + m.transcript.map { "**\($0.speaker.label):** \($0.text)" }.joined(separator: "\n\n")
        let panel = NSSavePanel()
        panel.allowedContentTypes = [UTType(filenameExtension: "md") ?? .plainText]
        panel.nameFieldStringValue = "\(m.title).md"
        if panel.runModal() == .OK, let url = panel.url { try? md.write(to: url, atomically: true, encoding: .utf8) }
    }
}
