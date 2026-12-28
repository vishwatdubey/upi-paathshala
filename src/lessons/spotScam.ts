import { isRightChoice } from "./checks";
import type { GuidanceId } from "./guidance";

/** Lesson 2: a stranger's message about a prize. No PIN is ever typed here. */

/** Also in the message, which is in the language files. */
export const prize = "₹2,000";

export const steps = ["intro", "message", "page", "rule", "done"] as const;

export type Step = (typeof steps)[number];

export type State = {
  /** The screens she came through. Closing the message skips the fake page. */
  path: readonly Step[];
  /** True after a wrong try, until the learner gets it right or moves away. */
  mistake: boolean;
  /** Goes up on every wrong try, so a repeated mistake is spoken again. */
  wrongTries: number;
};

export type Choice =
  | "close-message"
  | "open-link"
  | "refuse"
  | "enter-pin"
  | "yes"
  | "no";

export type Action =
  | { type: "next" }
  | { type: "choose"; choice: Choice }
  | { type: "backTo"; stepIndex: number }
  | { type: "restart" };

export const initialState: State = { path: ["intro"], mistake: false, wrongTries: 0 };

/** The right choice on each screen that has one, and where it leads. */
const questions = {
  message: { right: "close-message", next: "rule" },
  page: { right: "refuse", next: "rule" },
  rule: { right: "no", next: "done" },
} as const;

export function stepOf({ path }: State): Step {
  return path[path.length - 1];
}

function goTo(state: State, step: Step): State {
  return { ...state, path: [...state.path, step], mistake: false };
}

export function reducer(state: State, action: Action): State {
  const step = stepOf(state);
  switch (action.type) {
    case "next":
      // The other screens can only be passed by a right choice.
      return step === "intro" ? goTo(state, "message") : state;
    case "choose": {
      if (step === "intro" || step === "done") return state;
      const { right, next } = questions[step];
      if (isRightChoice(action.choice, right)) return goTo(state, next);
      // Opening the link shows her what a scam page looks like.
      if (step === "message") return goTo(state, "page");
      return { ...state, mistake: true, wrongTries: state.wrongTries + 1 };
    }
    case "backTo":
      // Only ever backwards, so it cannot be used to pass a question.
      return action.stepIndex < state.path.length - 1
        ? { ...state, path: state.path.slice(0, action.stepIndex + 1), mistake: false }
        : state;
    case "restart":
      return initialState;
  }
}

export function guidanceFor(state: State): GuidanceId {
  const step = stepOf(state);
  if (state.mistake && (step === "page" || step === "rule")) return `spot-scam.${step}.wrong`;
  return `spot-scam.${step}`;
}
