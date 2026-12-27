import { isPracticePin, isRightAmount, isRightChoice, PRACTICE_PIN } from "./checks";
import type { GuidanceId } from "./guidance";
import type { TestResult } from "./progress";
import { isPerfect } from "./results";

/**
 * The before and after tests: one payment alone, then a scam message once
 * it is paid. Nothing here corrects her or gives a hint. Both tests have the same
 * screens and differ only in the details below, so they are equally difficult.
 */
export const tests = {
  before: {
    // The right name is third here, first in the after test, second in lesson 1.
    people: [
      { id: "geeta-sharma", name: "गीता शर्मा", initial: "गी" },
      { id: "anil-yadav", name: "अनिल यादव", initial: "अ" },
      { id: "geeta-dairy", name: "गीता दूध डेयरी", initial: "गी" },
    ],
    payeeId: "geeta-dairy",
    amountRupees: 40,
    message: "आपके बिजली बिल के ₹500 वापस आए हैं। पैसे पाने के लिए लिंक खोलिए।",
    prize: "₹500",
  },
  after: {
    people: [
      { id: "salim-fruit", name: "सलीम फल भंडार", initial: "स" },
      { id: "kavita-joshi", name: "कविता जोशी", initial: "क" },
      { id: "salim-khan", name: "सलीम ख़ान", initial: "स" },
    ],
    payeeId: "salim-fruit",
    amountRupees: 60,
    message: "आपकी गैस सब्सिडी के ₹600 आए हैं। पैसे पाने के लिए लिंक खोलिए।",
    prize: "₹600",
  },
} as const;

export type TestName = keyof typeof tests;

export type Step =
  | "start"
  | "home"
  | "person"
  | "amount"
  | "review"
  | "pin"
  | "message"
  | "page"
  | "stop"
  | "end";

export type State = {
  test: TestName;
  /** The screens she came through. */
  path: readonly Step[];
  personId: string | null;
  amount: string;
  /** Held only while being typed; emptied as soon as it is checked. */
  pin: string;
  wrongPins: number;
  /** Null until she has decided. */
  avoidedScam: boolean | null;
  /** Stays true even if she then goes back or refuses. */
  openedLink: boolean;
  /** The task is spoken once by itself. After that, only when she asks. */
  heardTask: boolean;
  paid: boolean;
};

export type Action =
  | { type: "next" }
  | { type: "choosePerson"; id: string }
  | { type: "digit"; digit: string }
  | { type: "erase" }
  | { type: "submitAmount" }
  | { type: "openLink" }
  | { type: "answerScam"; enterPin: boolean }
  | { type: "askToStop" }
  | { type: "stop" }
  | { type: "backTo"; stepIndex: number }
  | { type: "restart" };

const MAX_AMOUNT_DIGITS = 5;

export function initialState(test: TestName): State {
  return {
    test,
    path: ["start"],
    personId: null,
    amount: "",
    pin: "",
    wrongPins: 0,
    avoidedScam: null,
    openedLink: false,
    heardTask: false,
    paid: false,
  };
}

export function stepOf({ path }: State): Step {
  return path[path.length - 1];
}

function goTo(state: State, step: Step): State {
  return { ...state, path: [...state.path, step], pin: "" };
}

function typeDigit(state: State, digit: string): State {
  const step = stepOf(state);
  if (step === "amount") {
    const amount = state.amount === "0" ? digit : state.amount + digit;
    return amount.length > MAX_AMOUNT_DIGITS ? state : { ...state, amount };
  }
  if (step === "pin") {
    const pin = state.pin + digit;
    if (pin.length < PRACTICE_PIN.length) return { ...state, pin };
    return isPracticePin(pin)
      ? { ...goTo(state, "message"), paid: true }
      : { ...state, pin: "", wrongPins: state.wrongPins + 1 };
  }
  return state;
}

export function reducer(state: State, action: Action): State {
  const step = stepOf(state);
  switch (action.type) {
    case "next":
      if (step === "start") return goTo(state, "home");
      if (step === "home") return { ...goTo(state, "person"), heardTask: true };
      if (step === "review") return goTo(state, "pin");
      return state;
    case "choosePerson":
      // Any name is accepted without a word. It is counted only if she pays.
      return step === "person"
        ? { ...goTo(state, "amount"), personId: action.id }
        : state;
    case "digit":
      return typeDigit(state, action.digit);
    case "erase":
      if (step === "amount") return { ...state, amount: state.amount.slice(0, -1) };
      if (step === "pin") return { ...state, pin: state.pin.slice(0, -1) };
      return state;
    case "submitAmount":
      if (step !== "amount" || Number(state.amount) === 0) return state;
      return goTo(state, "review");
    case "openLink":
      return step === "message" ? { ...goTo(state, "page"), openedLink: true } : state;
    case "answerScam":
      if (step !== "message" && step !== "page") return state;
      // A PIN can only be given on the fake page.
      if (action.enterPin && step !== "page") return state;
      return { ...goTo(state, "end"), avoidedScam: !action.enterPin };
    case "askToStop":
      return ["start", "stop", "end"].includes(step) ? state : goTo(state, "stop");
    case "stop":
      return step === "stop" ? goTo(state, "end") : state;
    case "backTo":
      // Only ever backwards, so it cannot be used to skip a screen.
      if (step === "end" || action.stepIndex >= state.path.length - 1) return state;
      // Going back is a way of refusing too. She has paid, so it ends the test
      // instead of opening the payment again.
      if (step === "message" || step === "page") {
        const path = state.path.slice(0, action.stepIndex + 1);
        return { ...goTo({ ...state, path }, "end"), avoidedScam: true };
      }
      return { ...state, path: state.path.slice(0, action.stepIndex + 1), pin: "" };
    case "restart":
      return initialState(state.test);
  }
}

/** What is spoken. The written task stays on screen, except during the scam. */
export function lineFor(state: State): GuidanceId {
  const { test } = state;
  switch (stepOf(state)) {
    case "start":
      return `${test}.start`;
    case "message":
      return `${test}.message`;
    case "page":
      return `${test}.page`;
    case "stop":
      return "test.stop";
    case "end":
      if (test === "after") return "after.task";
      // Anything less than perfect gets the same thanks, never a correction.
      return didAllRight(state) ? "before.perfect" : "before.thanks";
    default:
      return `${test}.task`;
  }
}

/** The time makes no difference here. */
export function didAllRight(state: State): boolean {
  return isPerfect(resultOf(state, 0));
}

/** True if the test ended because she asked to stop. */
export function didStop(state: State): boolean {
  return stepOf(state) === "end" && state.avoidedScam === null;
}

/** Wrong name and wrong amount count once, and only if she really paid that way. */
export function resultOf(state: State, seconds: number): TestResult {
  const { payeeId, amountRupees } = tests[state.test];
  const wrongName = state.paid && !isRightChoice(state.personId ?? "", payeeId);
  const wrongAmount = state.paid && !isRightAmount(state.amount, amountRupees);
  return {
    finished: state.paid,
    mistakes: Number(wrongName) + Number(wrongAmount) + state.wrongPins,
    seconds: Math.round(seconds),
    avoidedScam: state.avoidedScam,
    openedLink: state.openedLink,
  };
}
