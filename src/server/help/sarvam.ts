import "server-only";
import type { Language } from "@/languages/types";
import type { HelpScreen } from "@/lessons/helpScreens";
import { instructionsFor, meaningsFor, screenMeanings } from "./prismGuide";
import type { ScoredChoice } from "./pickQuestion";

/** Safe to show a tester: made only of our own words and a status code. */
export class SarvamError extends Error {}

/**
 * The only file that talks to Sarvam. Each call is made once, never retried.
 * Nothing is cached, saved or logged, and errors carry only a status code.
 * If Prism does badly in Hindi, the backup is `sarvam-105b` chat with a strict
 * JSON list of ids. It is not built.
 */
async function callSarvam(path: string, init: RequestInit): Promise<unknown> {
  const key = process.env.SARVAM_API_KEY;
  if (!key) throw new SarvamError("SARVAM_API_KEY is not set");
  const response = await fetch(`https://api.sarvam.ai${path}`, {
    ...init,
    method: "POST",
    cache: "no-store",
    headers: { ...init.headers, "api-subscription-key": key },
  });
  if (!response.ok) throw new SarvamError(`${path} answered ${response.status}`);
  return response.json();
}

/** Speech to text. An empty answer means no words were heard. */
export async function transcribe(
  audio: Uint8Array<ArrayBuffer>,
  type: string,
  { languageCode, keyTerms }: Language["speech"],
  signal: AbortSignal,
): Promise<string> {
  const plainType = type.split(";")[0]; // "audio/webm;codecs=opus" to "audio/webm"
  const form = new FormData();
  form.set(
    "file",
    new Blob([audio], { type: plainType }),
    `question.${plainType.split("/")[1]}`,
  );
  form.set("model", "saaras:v4");
  form.set("mode", "transcribe");
  form.set("language_code", languageCode);
  form.set("keyterms", JSON.stringify(keyTerms));

  const reply = (await callSarvam("/speech-to-text", { body: form, signal })) as {
    transcript?: unknown;
  };
  if (typeof reply.transcript !== "string") throw new SarvamError("/speech-to-text sent no text");
  return reply.transcript;
}

/** Scores every question on our list. Prism cannot write text, only score. */
export async function scoreQuestions(
  said: string,
  screen: HelpScreen,
  { spokenIn, examples }: Language["speech"],
  signal: AbortSignal,
): Promise<ScoredChoice> {
  const reply = (await callSarvam("/v2/systemone", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "sarvam-prism",
      state: { screen: screenMeanings[screen], learner_said: said },
      questions: {
        help: {
          type: "choice",
          instructions: instructionsFor(spokenIn),
          criteria: meaningsFor(examples),
        },
      },
    }),
    signal,
  })) as { answers?: { help?: Partial<ScoredChoice> } };

  const { choice, probabilities } = reply.answers?.help ?? {};
  if (!choice || !probabilities) throw new SarvamError("/v2/systemone sent no scores");
  return { choice, probabilities };
}
