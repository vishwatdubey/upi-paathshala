import type { NextRequest } from "next/server";
import type { HelpReply } from "@/lessons/helpQuestions";
import { maxAudioBytes } from "@/lessons/helpSettings";
import { isHelpScreen } from "@/lessons/helpScreens";
import { scoreQuestions, transcribe } from "@/server/help/fakeSarvam";
import { pickQuestion } from "@/server/help/pickQuestion";
import { isOverLimit } from "@/server/help/visitorLimit";

/**
 * Takes a recording and the current screen, and answers with one question id.
 * The recording and its words are never saved, logged or sent back.
 */
export async function POST(request: NextRequest) {
  if (isOverLimit(request.headers.get("x-forwarded-for") ?? "unknown")) {
    return problem(429);
  }

  const screen = request.nextUrl.searchParams.get("screen");
  if (!isHelpScreen(screen)) return problem(400);

  // Other websites cannot send this type here without our permission.
  if (!request.headers.get("content-type")?.startsWith("audio/")) return problem(415);

  const audio = await readAudio(request);
  if (audio === "too big") return problem(413);
  if (audio.byteLength === 0) return problem(400);

  const fake = request.headers.get("x-fake-reply") ?? "";
  try {
    const said = await transcribe(audio, fake);
    if (said.trim() === "") return reply("silence");
    return reply(pickQuestion(await scoreQuestions(said, screen, fake)));
  } catch {
    return problem(502);
  }
}

function reply(result: HelpReply["result"]) {
  return Response.json({ result } satisfies HelpReply);
}

function problem(status: number) {
  return new Response(null, { status });
}

/** Stops reading as soon as the recording is too big. */
async function readAudio(request: Request): Promise<Uint8Array | "too big"> {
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
