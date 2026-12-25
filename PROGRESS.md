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
- The empty space kept for the help button was removed to fit. Its place beside the back button is free.
- Tested in headless Chrome at 360x640: every screen's size, back, forward, reload, restart.

## Known limits

- On the last screen, the phone's back button returns to the PIN screen; the on-screen one goes home.
- Not tested on a real phone or with a screen reader.

## Next

- Step 3, parts B and C: add a Hindi voice to lesson 1.

## Not started

- First alone task, lessons 2 and 3, final alone task with surprise scam, results screen.
- Anything using Sarvam (voice lines, help button). No Sarvam calls made so far.
