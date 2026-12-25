import { helpQuestions, isHelpQuestion } from "@/lessons/helpQuestions";
import { replyTimeoutMs } from "@/lessons/helpSettings";
import type { ScoredChoice } from "./pickQuestion";

/**
 * Pretend Sarvam, so help can be built and tried without spending credits.
 * It ignores the recording. `fake` says which reply to give: any question id, or
 * "unsure", "close", "unknown", "silence", "slow" or "error".
 * Real calls replace this file; `sarvam-105b` is the backup if Prism does badly.
 */

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Speech to text. An empty answer means no words were heard. */
export async function transcribe(audio: Uint8Array, fake: string): Promise<string> {
  await wait(fake === "slow" ? replyTimeoutMs + 5_000 : 700);
  if (fake === "error") throw new Error("Pretend Sarvam error");
  return fake === "silence" ? "" : `नकली सवाल (${audio.byteLength})`;
}

/** Scores every question on our list, in the shape Prism answers. */
export async function scoreQuestions(
  said: string,
  screen: string,
  fake: string,
): Promise<ScoredChoice> {
  await wait(300);
  const choice = isHelpQuestion(fake) || fake === "unknown" ? fake : "press-now";
  const probabilities: Record<string, number> = Object.fromEntries(
    helpQuestions.map((id) => [id, 0]),
  );
  probabilities[choice] = fake === "unsure" ? 0.4 : fake === "close" ? 0.52 : 0.9;
  if (fake === "close") probabilities["this-screen"] = 0.45;
  return { choice, probabilities };
}
