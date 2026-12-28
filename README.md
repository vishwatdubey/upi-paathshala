# UPI Paathshala

**A safe place for elders and first-time users in India to practise UPI payments with pretend money, guided by a Hindi voice.**

Try it on your phone: **https://upi-paathshala.vercel.app**

Built for the Sarvam AI hackathon. It is a learning tool, not a payment app.

<p align="center">
  <img src="docs/screenshots/welcome.png" width="24%" alt="Welcome screen: a teacher, two lesson buttons and one large start button">
  <img src="docs/screenshots/choose-person.png" width="24%" alt="Choosing who to pay from three names, two of them similar">
  <img src="docs/screenshots/scam-message.png" width="24%" alt="A pretend scam message about winning 2,000 rupees, with buttons to open the link or close the message">
  <img src="docs/screenshots/results.png" width="24%" alt="Results screen listing what improved, with a safety reminder">
</p>
<p align="center"><em>Welcome, choosing a person, the scam message, and results (with made-up results).</em></p>

## The problem

Many elders and first-time users are afraid of paying the wrong person or being cheated. In a real app, a mistake can cost real money. Here they can make it safely.

## What the learner does

1. **A test alone:** pay a shop, then face a scam message. No hints, no help.
2. **Lesson 1, send money:** choose the name, enter the amount, check both, enter the practice PIN.
3. **Lesson 2, spot a prize scam:** you never need a PIN to *receive* money.
4. **A new test alone:** a different shop, amount and scam.
5. **Results:** what got better, and what to remember.

A Hindi voice guides the lessons, and a help button answers spoken questions.

## How it uses Sarvam

| Product | Exact model | Job |
| --- | --- | --- |
| Bulbul | `bulbul:v4-flash` | Speaks our Hindi lines, each made once and saved |
| Saaras | `saaras:v4` | Turns a spoken question into text |
| Prism | `sarvam-prism` | Picks which question was asked, from our fixed list |

## How help works

```mermaid
flowchart LR
    A[Microphone] --> B[Our server]
    B --> C[Saaras:<br/>speech to text]
    C --> D[Prism:<br/>which question?]
    D --> E[Our checked<br/>answer]
    E --> F[Saved audio]
```

## Safety choices

- **Pretend money and PIN only.** The practice PIN is on screen, and no other PIN is accepted.
- **Fixed code decides right and wrong**, never the AI.
- **AI never writes the advice.** It picks a question; we wrote the answers.
- **Unclear questions get "not understood"**, not a guess.
- **Our app does not save recordings.** They are sent to Sarvam only to be turned into text.
- **The API key stays on the server.**
- **Help has usage limits:** by default, 20 questions per visitor in 10 minutes, and 100 a day in total.

## Tech stack

Next.js 16, React 19, TypeScript and Tailwind CSS 4, on Vercel. Upstash Redis counts help questions.

| Folder | What is in it |
| --- | --- |
| `src/app/` | Pages and the help API |
| `src/components/` | Shared screen parts and drawings |
| `src/lessons/` | Lesson and test rules, Hindi lines, results |
| `src/server/help/` | Sarvam calls and usage limits |
| `public/audio/` | Saved voice lines |
| `scripts/`, `tests/` | Voice script, automatic tests |

## Run it

You need Node.js 24.

```bash
npm install
cp .env.example .env.local
npm run dev     # http://localhost:3000
npm test        # needs no key, makes no Sarvam calls
```

Everything except help works without a key.

| Variable in `.env.local` | Needed for |
| --- | --- |
| `SARVAM_API_KEY` | Help, and making new voice lines. Both are paid calls. |
| `HELP_LIMIT_PER_VISITOR`, `HELP_LIMIT_PER_DAY` | Optional: change the help limits |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Live site only: Upstash |

`npm start` (after `npm run build`) acts like the live site, so it blocks help without Upstash. Use `npm run dev` instead.

The voice script makes audio only for lines that are new or changed:

```bash
npm run voice                     # lists them, makes no calls
npm run voice -- --max-calls 5    # makes them, 5 calls at most
```

## Known limits

- Hindi only, with two lessons.
- Help knows a fixed list of questions, and can miss one that is worded differently.
- People on the same network may share one help limit.
- Tested by hand on a phone, but not yet on an iPhone or with a screen reader.
- Better results here do not prove that someone is safe from real scams.

## What is next

- More Indian languages. Any language not yet checked by a fluent speaker will be labelled Beta.
- A QR payment lesson.
