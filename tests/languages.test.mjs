// Tests every language file, and how a language is chosen. No web calls.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { NextRequest } from "next/server.js";
import { languages } from "@/languages/all";
import { isLanguageCode, languageCodes } from "@/languages/codes";
import { isShown, shownLanguages } from "@/languages/shown";
import { fill, spokenText, voiceRequests, written, writtenText } from "@/languages/text";
import { guidanceIds } from "@/lessons/guidance";
import { finishPart, getProgress, isPartway, readProgress, resetProgress } from "@/lessons/progress";
import { tests } from "@/lessons/soloTest";
import { prize } from "@/lessons/spotScam";
import { config, proxy } from "@/proxy";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const record = JSON.parse(read("scripts/voice-record.json"));

/** Every label and name replaced by a marker such as «next». */
const markers = new Proxy({}, { get: (_, kind) => new Proxy({}, { get: (_, name) => `«${kind}.${name}»` }) });

const asDraft = (code, run) => {
  const { status } = languages[code];
  languages[code].status = "draft";
  try {
    return run();
  } finally {
    languages[code].status = status;
  }
};

const inMode = (mode, run) => {
  const before = process.env.NODE_ENV;
  process.env.NODE_ENV = mode;
  try {
    return run();
  } finally {
    process.env.NODE_ENV = before;
  }
};

test("Hindi: every request is exactly the one its saved audio was made with", () => {
  const requests = voiceRequests(languages.hi);
  assert.equal(requests.length, guidanceIds.length);
  assert.deepEqual(Object.keys(record.hi).sort(), [...guidanceIds].sort());
  for (const { id, request } of requests) {
    assert.equal(JSON.stringify(request), JSON.stringify(record.hi[id]), id);
  }
});

for (const code of languageCodes) {
  const language = languages[code];
  const text = writtenText(language);
  const spoken = spokenText(language);

  test(`${code}: every line is written and spoken`, () => {
    assert.deepEqual(Object.keys(text.lines), [...guidanceIds]);
    for (const id of guidanceIds) {
      assert.ok(text.lines[id].full.trim(), id);
      assert.ok(spoken[id].trim(), id);
      assert.doesNotMatch(spoken[id], /\d/, `${id}: digits are only written`);
    }
  });

  test(`${code}: a language that is ready has all of its audio`, () => {
    if (language.status !== "ready") return;
    for (const { id, request } of voiceRequests(language)) {
      assert.ok(existsSync(new URL(`public/audio/${code}/${id}.mp3`, root)), id);
      assert.equal(JSON.stringify(request), JSON.stringify(record[code][id]), id);
    }
  });

  test(`${code}: every button named in a line is filled in from its own label`, () => {
    const lines = Object.entries(language.lines(markers)).flatMap(([id, line]) =>
      (typeof line === "string" ? [line] : [line.show, line.say, line.short])
        .filter(Boolean)
        .map((words) => [id, words]),
    );
    const steps = Object.entries(language.micSteps(markers)).flatMap(([id, all]) => all.map((words) => [id, words]));
    for (const [id, words] of [...lines, ...steps]) {
      for (const [, name] of words.matchAll(/'([^']*)'/g)) {
        // What an English phone shows. Every other name must come from the file's own labels.
        assert.ok(name === "Allow" || /^«(button|phone)\.\w+»$/.test(name), `${id}: '${name}'`);
      }
    }
    const filled = JSON.stringify([text, spoken]);
    assert.doesNotMatch(filled, /undefined|«/);
  });

  test(`${code}: scam messages show the same amount as the page after them`, () => {
    assert.ok(language.scamMessages.lesson.includes(prize));
    for (const name of ["before", "after"]) {
      assert.ok(language.scamMessages[name].includes(tests[name].prize), name);
    }
    assert.match(language.screen.inRealLife[3], /1930/);
  });

  test(`${code}: the letter beside each name is how the name begins`, () => {
    for (const { name, initial } of Object.values(text.people)) assert.ok(name.startsWith(initial), name);
  });

  test(`${code}: only the scam message's line is written shorter, and it ends the full line`, () => {
    const shorter = guidanceIds.filter((id) => text.lines[id].short);
    assert.deepEqual(shorter, ["spot-scam.message"]);
    const { full, short } = text.lines["spot-scam.message"];
    assert.ok(full.endsWith(short) && full !== short);
    assert.equal(written({ full, short }), short);
    assert.equal(written({ full }), full);
  });
}

test("Hindi: no line says a PIN is only for sending money", () => {
  for (const [id, line] of Object.entries(spokenText(languages.hi))) {
    assert.ok(!/पिन सिर्फ़ पैसे|सिर्फ़ पैसे भेजने/.test(line), id);
  }
});

test("Hindi: every number she has to use is also written in digits", () => {
  const digits = {
    पचास: "50", चालीस: "40", साठ: "60", "पाँच सौ": "500", "छह सौ": "600", "दो हज़ार": "2,000",
    "एक नौ तीन शून्य": "1930", "एक, दो, तीन, चार": "1234", "पाँच दबाइए": null, "फिर शून्य": "0",
  };
  for (const [id, { full }] of Object.entries(writtenText(languages.hi).lines)) {
    const text = full.normalize("NFD");
    for (const [words, number] of Object.entries(digits)) {
      const from = text.split(words.normalize("NFD"));
      if (number) for (const rest of from.slice(1)) assert.ok(rest.startsWith(` (${number})`), `${id}: ${words}`);
      else assert.equal(from.length, 1, id);
    }
    // Any other amount of money needs its digits too.
    assert.doesNotMatch(text, /(सौ|हज\u093cार|लाख) रुपये/, id);
  }
});

test("a line and its labels can be written one way and spoken another", () => {
  const language = {
    ...languages.hi,
    buttons: { ...languages.hi.buttons, next: { show: "Aage badhein", say: "आगे बढ़ें" } },
    lines: (names) => ({
      ...languages.hi.lines(names),
      "send-money.home": `'${names.button.next}'`,
      "send-money.amount": { show: `pachaas (50), '${names.button.next}'`, say: `पचास (50), '${names.button.next}'` },
    }),
  };
  const { lines, buttons } = writtenText(language);
  const spoken = spokenText(language);
  assert.equal(buttons.next, "Aage badhein");
  assert.equal(lines["send-money.home"].full, "'Aage badhein'");
  assert.equal(spoken["send-money.home"], "'आगे बढ़ें'");
  assert.equal(lines["send-money.amount"].full, "pachaas (50), 'Aage badhein'");
  assert.equal(spoken["send-money.amount"], "पचास, 'आगे बढ़ें'");
  assert.equal(fill("{total} / {typed}", { total: 4, typed: 0 }), "4 / 0");
});

test("no words for learners outside the language files", () => {
  const files = readdirSync(new URL("src", root), { recursive: true }).filter(
    (file) => /\.tsx?$/.test(file) && !file.startsWith("languages"),
  );
  assert.ok(files.length > 40);
  // From Devanagari to Malayalam.
  for (const file of files) assert.doesNotMatch(read(`src/${file}`), /[\u0900-\u0d7f]/, file);
});

test("a page never downloads another language's font", () => {
  const code = read("src/languages/fonts.ts").replace(/\/\*[\s\S]*?\*\//g, "");
  const fonts = code.match(/variable: "--font-text"/g).length;
  const notPreloaded = code.match(/preload: false/g)?.length ?? 0;
  assert.ok(fonts === 1 || notPreloaded === fonts, "with two fonts or more, all need preload: false");
});

test("drafts are shown only in development", () => {
  assert.ok(inMode("production", () => isShown("hi")));
  asDraft("hi", () => {
    assert.equal(inMode("production", () => isShown("hi")), false);
    assert.deepEqual(inMode("production", shownLanguages).filter(({ code }) => code === "hi"), []);
    assert.equal(inMode("development", () => isShown("hi")), true);
  });
  for (const code of [null, undefined, "", "xx", "toString", "HI"]) assert.equal(isLanguageCode(code), false);
});

const visit = (path, cookie) =>
  proxy(new NextRequest(`http://localhost${path}`, { headers: cookie ? { cookie } : {} }));
const shownPage = (response) => new URL(response.headers.get("x-middleware-rewrite")).pathname;

test("pages open in Hindi unless another shown language was chosen", () => {
  assert.equal(shownPage(visit("/")), "/hi");
  assert.equal(shownPage(visit("/test/before", "lang=hi")), "/hi/test/before");
  assert.equal(shownPage(visit("/results", "lang=xx")), "/hi/results");
  // The language is never part of the address.
  assert.equal(shownPage(visit("/hi/results")), "/hi/hi/results");
});

test("a link can set the language, and an unknown one changes nothing", () => {
  const good = visit("/test/before?lang=hi&x=1");
  assert.equal(good.status, 307);
  assert.equal(new URL(good.headers.get("location")).pathname, "/test/before");
  assert.equal(new URL(good.headers.get("location")).search, "?x=1");
  assert.match(good.headers.get("set-cookie"), /^lang=hi; .*Max-Age=31536000/);
  assert.equal(visit("/?lang=xx").headers.get("set-cookie"), null);
  asDraft("hi", () => {
    assert.equal(inMode("production", () => visit("/?lang=hi")).headers.get("set-cookie"), null);
  });
});

test("the language is not looked up for sound, our server route or Next.js's own files", () => {
  const matches = (path) => new RegExp(`^${config.matcher[0]}$`).test(path);
  for (const path of ["/", "/test/before", "/results"]) assert.ok(matches(path), path);
  for (const path of ["/audio/hi/help.stop.mp3", "/api/help", "/_next/static/a.js", "/icon.svg"]) {
    assert.ok(!matches(path), path);
  }
});

const good = { finished: true, mistakes: 0, seconds: 60, avoidedScam: true, openedLink: false };

test("both tests must be in the same language", () => {
  globalThis.window = { localStorage: { getItem: () => null, setItem() {}, removeItem() {} } };
  resetProgress();
  assert.equal(getProgress().language, null);
  finishPart("before", "hi", good);
  assert.equal(getProgress().language, "hi");
  finishPart("send-money", "another");
  assert.equal(getProgress().next, "send-money", "a part in another language does not count");
  finishPart("send-money", "hi");
  finishPart("spot-scam", "hi");
  finishPart("after", "another", good);
  assert.equal(getProgress().after, null);
  finishPart("after", "hi", good);
  assert.equal(getProgress().next, "results");
  resetProgress();
  assert.equal(getProgress().language, null);
});

test("changing language is only a question between the two tests", () => {
  const at = (next) => isPartway({ next });
  assert.deepEqual(["before", "send-money", "spot-scam", "after", "results"].map(at), [false, true, true, true, false]);
});

test("progress saved before there was a choice counts as Hindi", () => {
  const old = { next: "after", before: good, after: null };
  assert.equal(readProgress(JSON.stringify(old)).language, "hi");
  assert.deepEqual(readProgress(JSON.stringify({ ...old, language: "xx" })).before, null);
});
