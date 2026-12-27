import type { Answers } from "./helpAnswers";
import type { Step } from "./sendMoney";

/** Lesson 1: the checked answer to each question, on each screen. */
export const sendMoneyAnswers: Answers<Step> = {
  "press-now": {
    intro: "send-money.help.press-now.intro",
    home: "send-money.home",
    person: "send-money.person",
    amount: "send-money.amount",
    review: "send-money.review",
    pin: "send-money.pin",
    done: "send-money.help.press-now.done",
  },
  "this-screen": {
    intro: "send-money.intro",
    home: "send-money.help.this-screen.home",
    person: "send-money.help.this-screen.person",
    amount: "send-money.help.this-screen.amount",
    review: "send-money.help.this-screen.review",
    pin: "send-money.help.this-screen.pin",
    done: "send-money.help.this-screen.done",
  },
  "real-money": "help.real-money",
  "is-it-true": "help.real-money",
  "name-right": {
    person: "send-money.help.name-right.check",
    review: "send-money.help.name-right.check",
    other: "send-money.help.name-right.other",
  },
  "how-much": {
    amount: "send-money.amount",
    other: "send-money.help.how-much",
  },
  "what-pin": { pin: "help.what-pin.pin", other: "help.what-pin.other" },
  "real-pin": "help.real-pin",
  mistake: {
    person: "send-money.help.mistake.person",
    amount: "help.mistake.typing",
    pin: "help.mistake.typing",
    review: "help.mistake.review",
    other: "help.mistake.other",
  },
  "lost-money": "help.lost-money",
  stop: "help.stop",
  "not-understood": "help.not-understood",
};
