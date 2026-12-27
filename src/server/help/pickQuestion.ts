import { type HelpQuestion, isHelpQuestion } from "@/lessons/helpQuestions";
import { cutoffs } from "@/lessons/helpSettings";

/** The part of a Sarvam Prism `choice` answer that we use. */
export type ScoredChoice = {
  choice: string;
  probabilities: Record<string, number>;
};

/**
 * Turns the AI's scores into one id from our list. An id we do not know, a low
 * score, or two close scores all become "not understood", never a guess.
 */
export function pickQuestion({ choice, probabilities }: ScoredChoice): HelpQuestion {
  if (!isHelpQuestion(choice)) return "not-understood";

  // Someone who lost real money must never hear "it is only practice". The
  // other way round is harmless: that answer begins "if money has really gone".
  if (choice === "mistake" && !(probabilities["lost-money"] < cutoffs.lostMoneyDoubt)) {
    return "lost-money";
  }

  const top = probabilities[choice];
  const others = Object.entries(probabilities)
    .filter(([id]) => id !== choice)
    .map(([, score]) => score);
  const lead = top - Math.max(0, ...others);

  // Written so that a missing score fails too.
  return top >= cutoffs.minTop && lead >= cutoffs.minLead ? choice : "not-understood";
}

/** The two best ids with their scores, for tuning the cut-offs. */
export function topTwo({ probabilities }: ScoredChoice): string {
  return Object.entries(probabilities)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([id, score]) => `${id} ${score.toFixed(2)}`)
    .join(", ");
}
