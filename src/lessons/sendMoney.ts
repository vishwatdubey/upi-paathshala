import {
  isPracticePin,
  isRightAmount,
  isRightChoice,
  PRACTICE_PIN,
} from "./checks";
import type { GuidanceId } from "./guidance";

/** Lesson 1: the story, the order of the steps, and how each action moves on. */

export const people = [
  { id: "ramesh-kumar", name: "रमेश कुमार", initial: "र" },
  { id: "ramesh-kirana", name: "रमेश किराना स्टोर", initial: "र" },
  { id: "seema-devi", name: "सीमा देवी", initial: "सी" },
] as const;

export const payee = people[1];
export const amountRupees = 50;

const MAX_AMOUNT_DIGITS = 5;

const steps = [
  "intro",
  "home",
  "person",
  "amount",
  "review",
  "pin",
  "done",
] as const;

export type Step = (typeof steps)[number];

export type State = {
  step: Step;
  amount: string;
  /** Held only while being typed; emptied as soon as it is checked. */
  pin: string;
  /** True after a wrong try, until the learner gets it right or moves away. */
  mistake: boolean;
};

export type Action =
  | { type: "next" }
  | { type: "choosePerson"; id: string }
  | { type: "digit"; digit: string }
  | { type: "erase" }
  | { type: "submitAmount" }
  | { type: "back" }
  | { type: "restart" };

export const initialState: State = {
  step: "intro",
  amount: "",
  pin: "",
  mistake: false,
};

function move(state: State, by: 1 | -1): State {
  const step = steps[steps.indexOf(state.step) + by] ?? state.step;
  return { ...state, step, pin: "", mistake: false };
}

/** Moves on if the try was right; otherwise stays and shows the mistake line. */
function answer(state: State, right: boolean): State {
  return right ? move(state, 1) : { ...state, pin: "", mistake: true };
}

function typeDigit(state: State, digit: string): State {
  if (state.step === "amount") {
    const amount = state.amount === "0" ? digit : state.amount + digit;
    return amount.length > MAX_AMOUNT_DIGITS ? state : { ...state, amount };
  }
  if (state.step === "pin") {
    const pin = state.pin + digit;
    return pin.length < PRACTICE_PIN.length
      ? { ...state, pin }
      : answer(state, isPracticePin(pin));
  }
  return state;
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "next":
      // Steps with something to check can only be passed by a right answer.
      return ["intro", "home", "review"].includes(state.step)
        ? move(state, 1)
        : state;
    case "choosePerson":
      return state.step === "person"
        ? answer(state, isRightChoice(action.id, payee.id))
        : state;
    case "digit":
      return typeDigit(state, action.digit);
    case "erase":
      if (state.step === "amount")
        return { ...state, amount: state.amount.slice(0, -1) };
      if (state.step === "pin") return { ...state, pin: state.pin.slice(0, -1) };
      return state;
    case "submitAmount":
      return state.step === "amount"
        ? answer(state, isRightAmount(state.amount, amountRupees))
        : state;
    case "back":
      return move(state, -1);
    case "restart":
      return initialState;
  }
}

export function guidanceFor({ step, mistake }: State): GuidanceId {
  if (mistake && (step === "person" || step === "amount" || step === "pin")) {
    return `send-money.${step}.wrong`;
  }
  return `send-money.${step}`;
}
