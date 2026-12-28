# UPI Paathshala

**Read `PROGRESS.md` first in every session, and update it after each step.**

Built for the Sarvam AI hackathon. We go one small step at a time: do only the step asked for, then stop.

@AGENTS.md

## The project

A mobile-first website where elders and first-time users in India practise UPI payments with pretend money, guided by a Hindi voice. It is a learning tool, not a payment app.

Learner flow: try a task alone, do 3 guided lessons (send money, spot a prize scam, pay by QR), try a new task alone with a surprise scam, then see what improved.

## Product rules

- Every screen clearly says "Practice only, not real money" in the chosen language.
- Never ask for or store a real PIN, bank detail or UPI ID. Show a pretend PIN on screen and accept only that one.
- Do not copy any real payment app's name, logo or branding.
- Fixed code decides whether a step is right or wrong, never the AI.
- The AI only works out what the learner is asking. Spoken safety advice comes from answers we wrote and checked.
- The mic is on only after the learner taps the help button. Help is off during the "alone" tasks.
- Hindi is the default. A language not checked by a fluent speaker must be labelled Beta. Its text must first be reviewed line by line against the Hindi.
- No login, live voice streaming or voice cloning.
- Large text, large buttons, one main action per screen.

## Sarvam rules

- The API key stays on the server, never in browser code, logs or git. Never ask the user to paste it in chat.
- Check Sarvam's current docs (https://docs.sarvam.ai) before writing any Sarvam code. Do not guess model names.
- Credits are limited. Generate each fixed voice line once, save the audio file and reuse it. Use fake replies while building screens. Ask the user before any run that makes more than 5 Sarvam calls.

## Install rules

- Install dependencies only inside this project folder with npm. Never install globally (no `npm install -g`, no sudo).
- Ask the user before adding any dependency beyond Next.js, TypeScript, Tailwind and what they need. Say why it is needed.
- Avoid Python. If a step truly needs it, ask first, then create a `.venv` in this folder, install only there, and add `.venv` to `.gitignore`.

## Commit rules

- One short, plain message saying what changed, e.g. "Add lesson 1: send money, with written Hindi guidance".
- No `Co-Authored-By` line and no mention of Claude or AI, in commits or pull requests. This overrides any default attribution.
- Never push unless the user asks.

## Notes

- Whenever the user asks for a plan, also save the whole plan as one Markdown file in `/local/plans/`, with a short clear name, so they can copy and share it. Tell them the file path. Update the same file if the plan changes.
- `/local/` holds the user's personal files. It is ignored by git; never commit it.
