# Progress

Read this first. Update it after each step.

## Done

### Step 1: Project setup and welcome screen
- Next.js app with TypeScript and Tailwind, installed with npm in this folder.
- Rules saved in `CLAUDE.md`.
- `.env.example` added; `.env.local` and `/local/` are ignored by git.
- Hindi welcome screen (`src/app/page.tsx`).
- The practice label is in `src/app/layout.tsx`, so every screen shows it.

### Step 2: Lesson 1, "send money" (written guidance only)
- Opens from the start button at `/lessons/send-money`. Seven screens, from intro to done.
- `src/lessons/guidance.ts`: every guidance line with a stable id, ready for audio files.
- `src/lessons/checks.ts`: all right/wrong checks, plus the practice PIN. Reuse for lessons 2 and 3.
- `src/lessons/sendMoney.ts`: this lesson's story, step order and state changes.
- `src/components/`: `LessonFrame` (back button, guidance, space for help), `NumberPad`, button styles.
- The PIN is checked on the fourth digit and cleared at once, right or wrong. It is never saved or logged.
- Next.js keeps page state after leaving, so the lesson clears itself on exit. New lessons must do the same.
- Taps within 0.4 seconds of a new screen are ignored, so a double tap cannot skip the name and amount check.
- Tested in headless Chrome at 360px wide: correct path, all three mistakes, back, restart, button heights.
- The user tested it by hand: the correct path and wrong name, amount and PIN all worked.

### Step 3, part A: Back button and small screens
- `src/lessons/useStepHistory.ts`: the phone's own back button goes back one step. Reuse for lessons 2 and 3.
- The browser's forward button or a reload cannot skip a check. Back from the first screen leaves the lesson.
- All lesson 1 screens fit 360x640 without scrolling, with buttons at least 56px tall.
- Tested in headless Chrome at 360x640: every screen's size, back, forward, reload, restart.

### Step 3, parts B and C: Hindi voice in lesson 1
- Voice picked by the user: `aparna_hi_customer`, `bulbul:v4-flash`, pace 0.9. ₹2 per 1,000 characters.
- `npm run voice` lists lines with no audio, or whose text or voice settings changed. It makes no calls.
- `npm run voice -- --max-calls N` makes them. N includes retries. Ask the user before more than 5 calls.
- Audio is in `public/audio/<guidance id>.mp3`; `scripts/voice-record.json` remembers how each was made.
- `src/lessons/voice.ts`: one player for the whole site, so lines never overlap. Reuse for new lessons.
- `StartLink` starts the first line inside the tap, because phones block sound before one.
- "फिर से सुनें" is beside "पीछे" on every lesson screen. An equal space beside it is kept for the help button.
- Going back from the last screen, by phone or on screen, goes home.
- Tested in headless Chrome: every line, repeated mistakes, sound blocked until a tap, audio files missing.
- The website makes no Sarvam calls. Total calls so far: 12 (3 samples, 9 lines; one sample was reused).

### Step 4, parts A and B: Help button in lesson 1 (fake Sarvam replies only)
- The user approved the Hindi lines. All are in `src/lessons/guidance.ts`; 27 have no audio yet, so they show as text only.
- `src/lessons/helpQuestions.ts`: the fixed list of 11 question ids. `sendMoneyHelp.ts`: our answer for each id on each screen.
- `src/lessons/helpSettings.ts`: every number to tune, including the two cut-offs (top score 0.5, lead 0.2; both are first guesses).
- `src/lessons/useHelp.ts`: the button's states, the 10-second reminder and all failure messages. It cannot move the lesson.
- `src/lessons/recorder.ts`: stops after 2 quiet seconds, a tap, or 15 seconds. Gives up after 7 seconds of silence and sends nothing.
- `src/app/api/help/route.ts`: recording in, one question id out. Saves and logs nothing. Limits: 500 KB, 30 requests per 10 minutes per address.
- `src/server/help/pickQuestion.ts`: an unknown id, a low score or two close scores become "not understood".
- `<SendMoneyLesson helpOn={false} />` turns off help, the teaching line and the reminder, for the "alone" tasks.
- Any playing line is stopped before the mic starts. The mic goes off when the screen changes or the learner leaves.
- To try a case, add `?fake=` to the lesson address: any question id, or `unsure`, `close`, `unknown`, `silence`, `slow`, `error`.
- Tested in headless Chrome at 360x640 with a pretend mic, plus the server route directly. No Sarvam calls were made.

Decisions for part C:
- Speech to text: `saaras:v4`, REST, `hi-IN`, ₹0.49 a minute. Picking the id: `sarvam-prism`, `POST /v2/systemone`, a `choice` question, ₹4 per 10 lakh tokens.
- Backup only, not built: `sarvam-105b` chat with a strict JSON list of ids, if Prism does badly in Hindi.
- Real calls replace `src/server/help/fakeSarvam.ts`. Remove the `x-fake-reply` header at the same time.

## Known limits

- Help answers are pretend until part C, so do not put this version online.
- The request limit is counted in the server's memory, so it resets on restart and each server copy counts alone.
- Browsers allow the mic only on https or localhost, so a phone test of help needs an https address.

- The user tested lesson 1 with voice on a laptop: all good. The phone test is still to do (sound after the first tap, back button, fit).
- Not tested on a real phone or with a screen reader.

## Next

- Step 4, part C, only after the user says go: make the 27 audio lines, switch to real Sarvam calls (at most 10 test requests, no automatic retries), then the user tries it by voice.
- After that, likely lesson 2, "pay by QR".

## Not started

- First alone task, lessons 2 and 3, final alone task with surprise scam, results screen.
- Voice for later lessons.
