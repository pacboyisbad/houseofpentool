# Pentool Copilot

A private, real-time call copilot for macOS 26 (Tahoe) on Apple silicon. It's a menu-bar app that:

- listens to **your mic** and the **call app's audio** (Zoom, Chrome, Safari, Teams) as two separate streams, with headphones on and no virtual driver
- transcribes both on the Mac (SpeechAnalyzer + SpeechTranscriber)
- follows your meeting script and shows what to say next
- answers client questions from your **meeting pack** (deck PDF + script + pricing) with `claude-haiku-5-5`, streaming, with prompt caching
- writes a summary, checklist and follow-up email after the call with `claude-sonnet-5-5`

## Build

You need Xcode 26 and [XcodeGen](https://github.com/yonaskolb/XcodeGen).

```bash
brew install xcodegen
```

```bash
cd PentoolCopilot && xcodegen generate && open PentoolCopilot.xcodeproj
```

In Xcode, choose your team under Signing & Capabilities, then Run (⌘R). The app shows up as a waveform icon in the menu bar, with no Dock icon.

On first use macOS asks for **Microphone**, **System Audio Recording** (for the process tap) and, the first time, downloads the on-device speech model.

To make a signed and notarised build to install on another Mac, use `scripts/notarize.sh` (instructions at the top of the file).

## Use

1. **Settings… → API key**: paste your Anthropic key. It's stored in the Keychain.
2. **Meeting setup…**: press **+**, name the meeting and client, drop the deck PDF, paste the script (see `Samples/cross-culture-script.md`), pricing and notes. Packs are saved and can be reused.
3. Pick the call app, then press **Test**: talk and play a YouTube clip. Both level meters should move and both lines should transcribe.
4. **Start call**. The panel floats beside the call without taking focus.
5. **⌥E** ends the call, saves the transcript and opens the summary window.

### Script format

```
## Section title (3 min)
"A line to say, in quotes"
Ask: A question to ask
```

### Hotkeys (you can change them in Settings → Hotkeys)

| Key | Action |
|---|---|
| ⌥Space | Show or hide panel |
| ⌥Return | Answer the client's last line now |
| ⌥→ / ⌥← | Next or previous section |
| ⌥/ | Type a question |
| ⌥P | Pause or resume listening |
| ⌥E | End call and write the summary |

## Screen-share safety

`sharingType = .none` is set, but macOS 15+ ScreenCaptureKit ignores it, so:

- **Share one window or tab, never the whole screen.** This is the rule that actually works.
- The app watches for share toolbars (best-effort) and auto-hides the panel, showing a ⚠︎ in the menu bar. ⌥Space brings it back.
- Settings → Panel lets you open the panel on a second display.
- Run **Screen-share self-test** in the setup window on every new call app.

Detection reads other apps' window titles, which macOS only exposes after you grant **Screen Recording** permission. Without it, detection only catches Zoom's share toolbar.

## Privacy

- Audio is never stored or uploaded. Only text is sent to the API: the meeting pack and the last 90 seconds of transcript.
- Transcripts and summaries live in SwiftData on this Mac. **Delete meeting** removes them.
- Tell the client: "I use an AI note-taker so I can focus on you. Is that okay?"

## Code map

| Folder | What's in it |
|---|---|
| `App/` | App entry and menu, `AppController` (panel, hotkeys), `CallSession` (live state, question detection, answers, wrap-up), `ScreenShareGuard` |
| `Audio/` | `MicCapture` (AVAudioEngine), `ProcessTapCapture` (Core Audio process tap + aggregate device) |
| `Speech/` | `StreamTranscriber`: one SpeechAnalyzer per stream, volatile + final results |
| `AI/` | Prompts (verbatim from the design doc), streaming Messages API client, question detector |
| `Model/` | SwiftData models (`MeetingPack`, `Meeting`), `ScriptTracker` |
| `UI/` | Overlay panel, setup, summary, settings |

## Milestone test plan

| # | Test |
|---|---|
| 1 | Menu → *Show panel with sample data*: the panel floats over Zoom without taking focus |
| 2 | Setup → Test: speak, and words appear in under a second |
| 3 | Play a YouTube clip in Chrome with headphones on: it shows as Client |
| 4 | Load the deck, script and pricing, quit, reopen: the pack is still there |
| 5 | Read the opening lines aloud: the section moves on |
| 6 | A friend on Zoom asks "How much is the Heritage Launch?": the price appears in about 2 s |
| 7 | Share a single window: the panel isn't visible. Share the full screen: the panel auto-hides |
| 8 | End a test call: the summary and email match what was said |
| 9 | Install the notarised build on a clean Mac |
