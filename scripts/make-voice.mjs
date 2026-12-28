/**
 * Makes one MP3 for every guidance line with Sarvam text to speech.
 * Run by hand on this computer only; the website just plays the saved files.
 *
 * npm run voice                                shows what is missing, makes no calls
 * npm run voice -- --lang hi --max-calls 10    makes the missing files of one language,
 *                                              never more than 10 calls
 *
 * A line is made again only if its text or the voice settings changed. Both are
 * in the language's own file in src/languages/.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { languages } from "../src/languages/all.ts";
import { voiceRequests } from "../src/languages/text.ts";

const AT_ONCE = 3;

const root = new URL("../", import.meta.url);
const audioFile = (lang, id) => new URL(`public/audio/${lang}/${id}.mp3`, root);
/** Remembers the exact request behind each saved file, by language. */
const recordFile = new URL("scripts/voice-record.json", root);
const record = existsSync(recordFile)
  ? JSON.parse(await readFile(recordFile, "utf8"))
  : {};

function option(name) {
  const at = process.argv.indexOf(name);
  return at === -1 ? undefined : process.argv[at + 1];
}
const lang = option("--lang");
if (lang !== undefined && !languages[lang]) throw new Error(`No language called ${lang}`);
const maxCalls = Number(option("--max-calls") ?? 0);
// So that a run can never spend credits on a language nobody meant.
if (maxCalls > 0 && !lang) throw new Error("Say which language, for example --lang hi");
let calls = 0;

const missing = [];
for (const code of lang ? [lang] : Object.keys(languages)) {
  const requests = voiceRequests(languages[code]);
  if (!requests) {
    console.log(`${code}: no voice chosen yet`);
    continue;
  }
  const lines = requests.filter(
    ({ id, request }) =>
      !existsSync(audioFile(code, id)) ||
      JSON.stringify(record[code]?.[id]) !== JSON.stringify(request),
  );
  const characters = lines.reduce((sum, { request }) => sum + [...request.text].length, 0);
  console.log(`${code}: ${lines.length} lines to make, ${characters} characters`);
  for (const { id } of lines) console.log(`  ${id}`);
  missing.push(...lines);
}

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
  // Never retried on its own, to protect the credits. Run the script again instead.
  const response = await callSarvam(request);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(`Sarvam answered ${response.status}: ${body?.error?.message ?? "no details"}`);
  }
  const { audios } = await response.json();
  if (!audios?.[0]) throw new Error("Sarvam sent no audio");
  await writeFile(audioFile(lang, id), Buffer.from(audios[0], "base64"));
  record[lang][id] = request;
  console.log(`Saved ${id}`);
}

if (missing.length > 0 && maxCalls > 0) {
  if (!process.env.SARVAM_API_KEY) throw new Error("SARVAM_API_KEY is not set in .env.local");
  await mkdir(new URL(`public/audio/${lang}/`, root), { recursive: true });
  record[lang] ??= {};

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
