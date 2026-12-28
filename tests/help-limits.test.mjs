// Tests the real help route with pretend Upstash and Sarvam. No web calls.
import assert from "node:assert/strict";
import { beforeEach, mock, test } from "node:test";
import { NextRequest } from "next/server.js";
import { POST } from "@/app/api/help/route";
import { languages } from "@/languages/all";

const UPSTASH = "https://pretend.upstash.test";
const NOON_IN_INDIA = Date.parse("2027-01-10T12:00:00+05:30");

let counts; // What the pretend Upstash remembers: name -> { value, until }
let upstash; // "up", "down", "refuses", "command fails" or "never answers"
let upstashCalls;
let sarvamCalls;
let sent; // The bodies sent to the pretend Sarvam.
let warnings;

globalThis.fetch = async (input, init) => {
  const url = new URL(input);
  if (url.origin === UPSTASH) return pretendUpstash(url, init);
  if (url.origin === "https://api.sarvam.ai") {
    sarvamCalls++;
    sent.push(init.body);
    return url.pathname === "/speech-to-text"
      ? Response.json({ transcript: "pretend words" })
      : Response.json({
          answers: { help: { choice: "what-pin", probabilities: { "what-pin": 0.9, stop: 0.1 } } },
        });
  }
  throw new Error(`A test tried to reach ${url.origin}`);
};

async function pretendUpstash(url, { headers, body, signal }) {
  upstashCalls++;
  assert.equal(url.pathname, "/multi-exec");
  assert.equal(headers.Authorization, "Bearer pretend-token");
  if (upstash === "down") throw new TypeError("fetch failed");
  if (upstash === "refuses") return Response.json({ error: "WRONGPASS" }, { status: 401 });
  if (upstash === "command fails") return Response.json([{ error: "ERR" }, { error: "ERR" }]);
  if (upstash === "never answers") {
    return new Promise((_, reject) => {
      signal.addEventListener("abort", () => reject(signal.reason));
    });
  }
  return Response.json(
    JSON.parse(body).map(([command, key, seconds]) => {
      const saved = counts.get(key);
      const entry = saved && saved.until > Date.now() ? saved : { value: 0, until: Infinity };
      counts.set(key, entry);
      if (command === "INCR") return { result: ++entry.value };
      if (command === "DECR") return { result: --entry.value };
      assert.equal(command, "EXPIRE");
      entry.until = Date.now() + Number(seconds) * 1000;
      return { result: 1 };
    }),
  );
}

/** Asks one help question and gives back the status code. */
async function ask(
  address = "1.1.1.1",
  { type = "audio/webm", sound = "pretend sound", lang = "&lang=hi" } = {},
) {
  const response = await POST(
    new NextRequest(`http://localhost/api/help?screen=send-money.pin${lang}`, {
      method: "POST",
      body: sound,
      headers: { "Content-Type": type, "x-forwarded-for": address },
    }),
  );
  return response.status;
}

/** Many different visitors, all at the same moment. */
const askTogether = (many, from = 0) =>
  Promise.all(Array.from({ length: many }, (_, i) => ask(`visitor-${from + i}`)));

const howMany = (statuses, status) => statuses.filter((s) => s === status).length;

beforeEach(() => {
  mock.timers.reset();
  mock.timers.enable({ apis: ["Date"], now: NOON_IN_INDIA });
  mock.method(console, "warn", (line) => warnings.push(line));
  mock.method(console, "log", () => {});
  counts = new Map();
  upstash = "up";
  upstashCalls = sarvamCalls = 0;
  warnings = [];
  sent = [];
  process.env.NODE_ENV = "production";
  process.env.SARVAM_API_KEY = "pretend-key";
  process.env.KV_REST_API_URL = UPSTASH;
  process.env.KV_REST_API_TOKEN = "pretend-token";
  delete process.env.HELP_LIMIT_PER_VISITOR;
  delete process.env.HELP_LIMIT_PER_DAY;
});

test("one visitor gets 20 questions, and others are not affected", async () => {
  for (let i = 0; i < 20; i++) assert.equal(await ask(), 200);
  assert.equal(await ask(), 429);
  assert.equal(sarvamCalls, 40); // Two for each answered question.
  assert.deepEqual(warnings, ["[help] blocked: visitor limit"]);
  assert.equal(await ask("2.2.2.2"), 200);
});

test("a visitor can ask again after 10 minutes", async () => {
  for (let i = 0; i < 21; i++) await ask();
  mock.timers.tick(10 * 60_000);
  assert.equal(await ask(), 200);
});

test("a blocked visitor does not use up the daily total", async () => {
  for (let i = 0; i < 50; i++) await ask();
  assert.equal(counts.get("help:day:2027-01-10").value, 20);
});

test("one visitor asking many times at once still gets only 20", async () => {
  const statuses = await Promise.all(Array.from({ length: 60 }, () => ask()));
  assert.equal(howMany(statuses, 200), 20);
  assert.equal(sarvamCalls, 40);
});

test("150 visitors at once get 100 answers in total", async () => {
  const statuses = await askTogether(150);
  assert.equal(howMany(statuses, 200), 100);
  assert.equal(howMany(statuses, 429), 50);
  assert.equal(sarvamCalls, 200);
  assert.equal(warnings[0], "[help] blocked: daily total");
});

test("the daily total resets at midnight in India", async () => {
  mock.timers.setTime(Date.parse("2027-01-10T23:59:59+05:30"));
  await askTogether(100);
  assert.equal(await ask("late"), 429);
  mock.timers.setTime(Date.parse("2027-01-11T00:00:00+05:30"));
  assert.equal(await ask("late"), 200);
});

test("the daily total does not reset at midnight UTC", async () => {
  mock.timers.setTime(Date.parse("2027-01-10T23:59:59Z"));
  await askTogether(100);
  mock.timers.setTime(Date.parse("2027-01-11T00:00:01Z"));
  assert.equal(await ask("morning"), 429);
});

test("both limits can be changed from settings", async () => {
  process.env.HELP_LIMIT_PER_VISITOR = "2";
  process.env.HELP_LIMIT_PER_DAY = "3";
  assert.deepEqual([await ask(), await ask(), await ask()], [200, 200, 429]);
  assert.deepEqual([await ask("b"), await ask("c")], [200, 429]);
});

test("raising the daily total gives all of the extra questions", async () => {
  await askTogether(150);
  process.env.HELP_LIMIT_PER_DAY = "130";
  assert.equal(howMany(await askTogether(50, 1000), 200), 30);
});

test("a mistyped limit falls back to 20 and 100", async () => {
  process.env.HELP_LIMIT_PER_VISITOR = "lots";
  process.env.HELP_LIMIT_PER_DAY = "-5";
  for (let i = 0; i < 20; i++) assert.equal(await ask(), 200);
  assert.equal(await ask(), 429);
  assert.equal(howMany(await askTogether(90), 200), 80);
});

for (const state of ["down", "refuses", "command fails"]) {
  test(`live site: help is blocked when Upstash ${state}`, async () => {
    upstash = state;
    assert.equal(await ask(), 503);
    assert.equal(sarvamCalls, 0);
    assert.deepEqual(warnings, ["[help] blocked: counter down"]);
  });
}

test("live site: help is blocked when Upstash never answers", async () => {
  // AbortSignal.timeout does not keep Node awake by itself.
  const awake = setInterval(() => {}, 1000);
  upstash = "never answers";
  assert.equal(await ask(), 503);
  clearInterval(awake);
  assert.equal(sarvamCalls, 0);
});

for (const name of ["KV_REST_API_URL", "KV_REST_API_TOKEN"]) {
  test(`live site: help is blocked when ${name} is not set`, async () => {
    delete process.env[name];
    assert.equal(await ask(), 503);
    assert.equal(sarvamCalls + upstashCalls, 0);
    assert.deepEqual(warnings, ["[help] blocked: counter not set up"]);
  });
}

test("development: help works without Upstash, with the in-memory limit", async () => {
  process.env.NODE_ENV = "development";
  delete process.env.KV_REST_API_URL;
  delete process.env.KV_REST_API_TOKEN;
  for (let i = 0; i < 20; i++) assert.equal(await ask("laptop"), 200);
  assert.equal(await ask("laptop"), 429);
  assert.equal(upstashCalls, 0);
});

test("development: Upstash is never used, even when it is set up", async () => {
  process.env.NODE_ENV = "development";
  assert.equal(await ask("laptop-2"), 200);
  assert.equal(upstashCalls, 0);
});

test("the visitor's address is never stored or logged", async () => {
  process.env.HELP_LIMIT_PER_VISITOR = "1";
  await ask("203.0.113.7");
  await ask("203.0.113.7");
  assert.ok(![...counts.keys(), ...warnings].join().includes("203.0.113.7"));
});

test("a broken request is refused without being counted", async () => {
  assert.equal(await ask("a", { type: "text/plain" }), 415);
  assert.equal(await ask("a", { sound: "" }), 400);
  assert.equal(await ask("a", { sound: "x".repeat(500_001) }), 413);
  assert.equal(upstashCalls + sarvamCalls, 0);
});

test("Android and iPhone recordings are both accepted", async () => {
  for (const type of ["audio/webm;codecs=opus", "audio/mp4", "audio/mp4;codecs=mp4a.40.2"]) {
    assert.equal(await ask("phone", { type }), 200);
  }
});

test("only a language we know is accepted, and nothing is counted or sent otherwise", async () => {
  for (const lang of ["", "&lang=", "&lang=xx", "&lang=toString"]) {
    assert.equal(await ask("a", { lang }), 400, lang);
  }
  const { status } = languages.hi;
  languages.hi.status = "draft";
  assert.equal(await ask("a"), 400, "a draft on the live site");
  languages.hi.status = status;
  assert.equal(upstashCalls + sarvamCalls, 0);
});

test("Sarvam is told the language, its key terms and its example questions", async () => {
  assert.equal(await ask(), 200);
  const [form, body] = sent;
  assert.equal(form.get("language_code"), "hi-IN");
  assert.deepEqual(JSON.parse(form.get("keyterms")), ["UPI", "पिन", "रमेश किराना स्टोर"]);
  const { instructions, criteria } = JSON.parse(body).questions.help;
  assert.match(instructions, /usually in Hindi\./);
  for (const [question, said] of Object.entries(languages.hi.speech.examples)) {
    assert.ok(criteria[question].endsWith(` For example: ${said}`), question);
  }
  assert.doesNotMatch(criteria["not-understood"], /For example/);
});
