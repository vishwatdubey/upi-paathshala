/**
 * The id of every guidance line the learner reads and hears. The words are in
 * `src/languages/`, one file per language.
 *
 * The ids are the names of the saved audio files, so do not rename one. If the
 * wording changes, its audio must be made again.
 */
export const guidanceIds = [
  "send-money.intro",
  "send-money.home",
  "send-money.person",
  "send-money.person.wrong",
  "send-money.amount",
  "send-money.amount.wrong",
  "send-money.review",
  "send-money.pin",
  "send-money.pin.wrong",
  "send-money.done",

  "spot-scam.intro",
  "spot-scam.message",
  "spot-scam.page",
  "spot-scam.page.wrong",
  "spot-scam.rule",
  "spot-scam.rule.wrong",
  "spot-scam.done",
  "spot-scam.done.steps",

  // The two tests. Scam messages are read out as what the message says, never as our advice.
  "before.start",
  "before.task",
  "before.message",
  "before.page",
  "before.thanks",
  // Instead of the thanks, only when everything was right.
  "before.perfect",
  "after.start",
  "after.task",
  "after.message",
  "after.page",
  // Also asked in the lessons.
  "test.stop",

  // Results. Which ones are used is decided in results.ts.
  "results.start",
  "results.improved.scam",
  "results.improved.finished",
  "results.improved.mistakes",
  "results.improved.faster",
  "results.perfect",
  "results.no-change",
  "results.watch.pin",
  "results.watch.check",

  // Help: spoken once at the start, after 10 quiet seconds, or in answer to a question.
  "help.teach",
  "help.nudge",
  "help.real-money",
  "help.what-pin.pin",
  "help.what-pin.other",
  "help.real-pin",
  "help.mistake.typing",
  "help.mistake.review",
  "help.mistake.other",
  "help.is-it-true",
  "help.lost-money",
  "help.stop",
  "help.not-understood",

  // Help: when something goes wrong with the mic or the connection.
  "help.allow-mic",
  "help.no-mic",
  "help.silence",
  // Spoken after "help.no-mic". The written steps are in `micSteps`.
  "help.mic.android",
  "help.mic.iphone",
  "help.mic.in-app",
  "help.unavailable",

  // Help: answers that only make sense in lesson 1.
  "send-money.help.press-now.intro",
  "send-money.help.press-now.done",
  "send-money.help.this-screen.home",
  "send-money.help.this-screen.person",
  "send-money.help.this-screen.amount",
  "send-money.help.this-screen.review",
  "send-money.help.this-screen.pin",
  "send-money.help.this-screen.done",
  "send-money.help.name-right.check",
  "send-money.help.name-right.other",
  "send-money.help.how-much",
  "send-money.help.mistake.person",

  // Help: answers that only make sense in lesson 2.
  "spot-scam.help.press-now.message",
  "spot-scam.help.press-now.page",
  "spot-scam.help.press-now.rule",
  "spot-scam.help.real-pin",
] as const;

export type GuidanceId = (typeof guidanceIds)[number];
