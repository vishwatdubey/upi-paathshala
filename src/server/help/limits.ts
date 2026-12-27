import "server-only";
import { createHmac } from "node:crypto";
import { counterTimeoutMs, helpLimits } from "@/lessons/helpSettings";
import { isOverLimit } from "./visitorLimit";

export type Blocked =
  | "visitor limit"
  | "daily total"
  | "counter not set up"
  | "counter down";

const INDIA_OFFSET_MS = 5.5 * 60 * 60_000;
const DAY_SECONDS = 24 * 60 * 60;

/**
 * Counts one question, before any Sarvam call. Gives back why it is blocked,
 * or null if it may go ahead.
 *
 * The live site counts in Upstash Redis, shared by every copy of the server.
 * If Upstash is missing or down, help is blocked: no count, no Sarvam call.
 * `npm run dev` uses the in-memory visitor limit and never touches Upstash.
 */
export async function countQuestion(
  address: string,
  signal: AbortSignal,
): Promise<Blocked | null> {
  const perVisitor = setting("HELP_LIMIT_PER_VISITOR", helpLimits.perVisitor);
  const perDay = setting("HELP_LIMIT_PER_DAY", helpLimits.perDay);

  if (process.env.NODE_ENV === "development") {
    return isOverLimit(address, perVisitor) ? "visitor limit" : null;
  }

  // Vercel adds these two when the Upstash database is connected.
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return "counter not set up";

  async function send(commands: string[][]): Promise<number> {
    const response = await fetch(new URL("/multi-exec", url), {
      method: "POST",
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(commands),
      signal: AbortSignal.any([signal, AbortSignal.timeout(counterTimeoutMs)]),
    });
    const replies = (await response.json()) as { result?: unknown; error?: string }[];
    const count = replies[0]?.result;
    if (!response.ok || replies.some((r) => r.error) || typeof count !== "number") {
      throw new Error("Upstash could not count");
    }
    return count;
  }

  /** Adding and reading are one step, so questions at the same moment cannot slip past. */
  const addOne = (key: string, seconds: number) =>
    send([
      ["INCR", key],
      ["EXPIRE", key, String(seconds)],
    ]);

  // Each name holds its own time window, so a new window starts from zero.
  const now = Date.now();
  const window = Math.floor(now / helpLimits.visitorWindowMs);
  // Scrambled with our secret token, so the address itself is never stored.
  const visitor = createHmac("sha256", token).update(address).digest("hex");
  const day = new Date(now + INDIA_OFFSET_MS).toISOString().slice(0, 10);
  const dayKey = `help:day:${day}`;

  try {
    // The visitor comes first, so one blocked visitor cannot use up the day.
    const visitorCount = await addOne(
      `help:visitor:${visitor}:${window}`,
      helpLimits.visitorWindowMs / 1000,
    );
    if (visitorCount > perVisitor) return "visitor limit";

    if ((await addOne(dayKey, 2 * DAY_SECONDS)) > perDay) {
      // Take it back, so raising the limit later gives all of the extra questions.
      await send([["DECR", dayKey]]).catch(() => {});
      return "daily total";
    }
    return null;
  } catch {
    return "counter down";
  }
}

/** A limit from Vercel's settings. Missing or mistyped means our own number. */
function setting(name: string, normal: number): number {
  const text = process.env[name]?.trim() ?? "";
  return /^\d+$/.test(text) ? Number(text) : normal;
}
