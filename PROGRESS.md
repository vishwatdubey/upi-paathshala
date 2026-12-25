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

## Known limits

- Nobody has listened to the 9 new lines yet; check them for pronunciation.
- Not tested on a real phone or with a screen reader.

## Next

- Wait for the user's next step. Likely: lesson 2, "pay by QR".

## Not started

- First alone task, lessons 2 and 3, final alone task with surprise scam, results screen.
- The help button, and voice for later lessons.
