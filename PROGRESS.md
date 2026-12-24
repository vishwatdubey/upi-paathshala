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

## Known limits

- The phone's own back button leaves the lesson; the on-screen back button goes back one step.
- On short phones the amount and PIN screens need a little scrolling.
- Not tested on a real phone or with a screen reader.

## Next

- Wait for the user's next step. Likely: lesson 2, "pay by QR".

## Not started

- First alone task, lessons 2 and 3, final alone task with surprise scam, results screen.
- Anything using Sarvam (voice lines, help button). No Sarvam calls made so far.
