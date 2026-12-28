import type { NextRequest } from "next/server";
import { languages } from "@/languages/all";
import { isShown } from "@/languages/shown";
import type { HelpReply } from "@/lessons/helpQuestions";
import { isHelpScreen } from "@/lessons/helpScreens";
import { maxAudioBytes, replyTimeoutMs } from "@/lessons/helpSettings";
import { countQuestion } from "@/server/help/limits";
import { pickQuestion, topTwo } from "@/server/help/pickQuestion";
import { SarvamError, scoreQuestions, transcribe } from "@/server/help/sarvam";

/**
 * Takes a recording, the current screen and her language, and answers with one question id.
 * The recording and its words are never saved, logged or sent back.
 */
export async function POST(request: NextRequest) {
  const screen = request.nextUrl.searchParams.get("screen");
  const lang = request.nextUrl.searchParams.get("lang");
  if (!isHelpScreen(screen) || !isShown(lang)) return problem(400);
  const { speech } = languages[lang];

  // Other websites cannot send this type here without our permission.
  const type = request.headers.get("content-type") ?? "";
  if (!type.startsWith("audio/")) return problem(415);

  const audio = await readAudio(request);
  if (audio === "too big") return problem(413);
  if (audio.byteLength === 0) return problem(400);

  // Covers the count and both Sarvam calls, and stops them if the learner leaves.
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(replyTimeoutMs)]);

  // Must stay before any Sarvam call. Vercel sets this header itself, so a
  // visitor cannot fake their address.
  const address = request.headers.get("x-forwarded-for") ?? "unknown";
  const blocked = await countQuestion(address, signal);
  if (blocked) {
    // Shown in Vercel's logs too. Says only why, never who or what.
    console.warn(`[help] blocked: ${blocked}`);
    return problem(blocked === "visitor limit" || blocked === "daily total" ? 429 : 503);
  }

  try {
    const said = await transcribe(audio, type, speech, signal);
    if (said.trim() === "") {
      showTester("silence, no words heard");
      return reply("silence");
    }
    const scores = await scoreQuestions(said, screen, speech, signal);
    const chosen = pickQuestion(scores);
    showTester(`${chosen} | ${topTwo(scores)}`);
    return reply(chosen);
  } catch (error) {
    // Any other error could quote Sarvam's reply, and so what was said.
    showTester(`failed: ${error instanceof SarvamError ? error.message : "slow, or no connection"}`);
    return problem(502);
  }
}

/** For tuning the cut-offs with `npm run dev`. Never what was said. */
function showTester(result: string) {
  if (process.env.NODE_ENV === "development") console.log(`[help] ${result}`);
}

function reply(result: HelpReply["result"]) {
  return Response.json({ result } satisfies HelpReply);
}

function problem(status: number) {
  return new Response(null, { status });
}

/** Stops reading as soon as the recording is too big. */
async function readAudio(
  request: Request,
): Promise<Uint8Array<ArrayBuffer> | "too big"> {
  const parts: Uint8Array[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxAudioBytes) {
      await reader.cancel();
      return "too big";
    }
    parts.push(value);
  }
  return Buffer.concat(parts);
}
