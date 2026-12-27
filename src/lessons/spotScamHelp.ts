import type { Answers } from "./helpAnswers";
import type { Step } from "./spotScam";

/** Lesson 2: the checked answer to each question, on each screen. */
export const spotScamAnswers: Answers<Step> = {
  "press-now": {
    intro: "send-money.help.press-now.intro",
    message: "spot-scam.help.press-now.message",
    page: "spot-scam.help.press-now.page",
    rule: "spot-scam.help.press-now.rule",
    done: "send-money.help.press-now.done",
  },
  "this-screen": {
    intro: "spot-scam.intro",
    message: "spot-scam.message",
    page: "spot-scam.page",
    rule: "spot-scam.rule",
    done: "spot-scam.done",
  },
  "real-money": "help.real-money",
  // Before the message arrives, "is this true?" can only be about the lesson.
  "is-it-true": { intro: "help.real-money", other: "help.is-it-true" },
  "name-right": { intro: "spot-scam.intro", other: "help.is-it-true" },
  "how-much": { intro: "spot-scam.intro", other: "help.is-it-true" },
  "what-pin": "help.what-pin.other",
  "real-pin": "spot-scam.help.real-pin",
  mistake: "help.mistake.other",
  "lost-money": "help.lost-money",
  stop: "help.stop",
  "not-understood": "help.not-understood",
};
