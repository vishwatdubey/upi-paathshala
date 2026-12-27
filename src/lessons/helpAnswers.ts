import type { GuidanceId } from "./guidance";
import type { HelpQuestion } from "./helpQuestions";

/** One answer for the whole lesson, or different ones for some screens. */
type Answer<Step extends string> =
  | GuidanceId
  | (Partial<Record<Step, GuidanceId>> & { other: GuidanceId })
  | Record<Step, GuidanceId>;

/** A lesson's checked answer to each question, on each screen. */
export type Answers<Step extends string> = Record<
  Exclude<HelpQuestion, "repeat">,
  Answer<Step>
>;

/** `lineOnScreen` is what "repeat that" repeats. */
export function pickAnswer<Step extends string>(
  answers: Answers<Step>,
  question: HelpQuestion,
  step: Step,
  lineOnScreen: GuidanceId,
): GuidanceId {
  if (question === "repeat") return lineOnScreen;
  const answer = answers[question];
  if (typeof answer === "string") return answer;
  return answer[step] ?? ("other" in answer ? answer.other : "help.not-understood");
}
