/**
 * Makes one MP3 for every guidance line with Sarvam text to speech.
 * Run by hand on this computer only; the website just plays the saved files.
 *
 * npm run voice                      shows what is missing, makes no calls
 * npm run voice -- --max-calls 10    makes the missing files, retries included
 *
 * A line is made again only if its text or the voice settings changed.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { guidance } from "../src/lessons/guidance.ts";

const settings = {
  model: "bulbul:v4-flash",
  language_code: "hi-IN",
  speaker: "aparna_hi_customer",
  pace: 0.9, // Slightly slower than normal.
  speech_sample_rate: 24000,
  output_audio_codec: "mp3",
};
const AT_ONCE = 3;

const root = new URL("../", import.meta.url);
const audioFile = (id) => new URL(`public/audio/${id}.mp3`, root);
/** Remembers the exact request behind each saved file. */
const recordFile = new URL("scripts/voice-record.json", root);
const record = existsSync(recordFile)
  ? JSON.parse(await readFile(recordFile, "utf8"))
  : {};

const missing = Object.entries(guidance)
  .map(([id, text]) => ({ id, request: { text, ...settings } }))
  .filter(
    ({ id, request }) =>
      !existsSync(audioFile(id)) ||
      JSON.stringify(record[id]) !== JSON.stringify(request),
  );
const characters = missing.reduce((sum, { request }) => sum + [...request.text].length, 0);
console.log(`To make: ${missing.length} lines, ${characters} characters`);
for (const { id } of missing) console.log(`  ${id}`);

const flag = process.argv.indexOf("--max-calls");
const maxCalls = flag === -1 ? 0 : Number(process.argv[flag + 1]);
let calls = 0;

function callSarvam(request) {
  if (calls >= maxCalls) throw new Error("call limit reached");
  calls++;
  return fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: {
      "api-subscription-key": process.env.SARVAM_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(30_000),
  });
}

async function make({ id, request }) {
  let response = await callSarvam(request);
  // Other errors (bad request, bad key, no credit) would only fail again.
  if (response.status === 429 || response.status >= 500) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    response = await callSarvam(request);
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(`Sarvam answered ${response.status}: ${body?.error?.message ?? "no details"}`);
  }
  const { audios } = await response.json();
  if (!audios?.[0]) throw new Error("Sarvam sent no audio");
  await writeFile(audioFile(id), Buffer.from(audios[0], "base64"));
  record[id] = request;
  console.log(`Saved ${id}`);
}

if (missing.length > 0 && maxCalls > 0) {
  if (!process.env.SARVAM_API_KEY) throw new Error("SARVAM_API_KEY is not set in .env.local");
  await mkdir(new URL("public/audio/", root), { recursive: true });

  const queue = [...missing];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      for (let line = queue.shift(); line; line = queue.shift()) {
        try {
          await make(line);
        } catch (error) {
          process.exitCode = 1;
          console.error(`Failed ${line.id}: ${error.message}`);
        }
      }
    }),
  );
  await writeFile(recordFile, `${JSON.stringify(record, null, 2)}\n`);
  console.log(`Sarvam calls made: ${calls}`);
}
