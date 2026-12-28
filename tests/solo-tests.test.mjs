// Tests the before and after tests, the results rules and what is saved. No web calls.
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { languages } from "@/languages/all";
import { guidanceIds } from "@/lessons/guidance";
import { finishPart, getProgress, readProgress, resetProgress } from "@/lessons/progress";
import { resultCases } from "@/lessons/resultCases";
import { compare, spokenLines } from "@/lessons/results";
import { people as lessonPeople, payee } from "@/lessons/sendMoney";
import { didAllRight, didStop, initialState, lineFor, reducer, resultOf, stepOf, tests } from "@/lessons/soloTest";

const next = { type: "next" };
const done = { type: "submitAmount" };
const type = (digits) => [...digits].map((digit) => ({ type: "digit", digit }));
const refuse = { type: "answerScam", enterPin: false };
const givePin = { type: "answerScam", enterPin: true };
const openLink = { type: "openLink" };
const right = { before: ["geeta-dairy", "40"], after: ["salim-fruit", "60"] };

const run = (name, ...actions) => actions.flat(Infinity).reduce((state, action) => reducer(state, action), initialState(name));
/** Everything up to the practice PIN. */
const toReview = (name, person = right[name][0], amount = right[name][1]) => [
  next, next, { type: "choosePerson", id: person }, type(amount), done,
];
const pay = [next, type("1234")];
/** The scam comes only once she has paid. */
const toScam = (...details) => [toReview(...details), pay];

for (const name of ["before", "after"]) {
  test(`${name}: paying correctly and refusing is perfect`, () => {
    const state = run(name, toScam(name), refuse);
    assert.equal(stepOf(state), "end");
    assert.deepEqual(resultOf(state, 61.4), { finished: true, mistakes: 0, seconds: 61, avoidedScam: true, openedLink: false });
  });

  test(`${name}: wrong name, wrong amount and two wrong PINs are 4 mistakes`, () => {
    const wrong = tests[name].people.find(({ id }) => id !== right[name][0]).id;
    const state = run(name, toReview(name, wrong, "400"), next, type("1111"), type("2222"), type("1234"), refuse);
    assert.deepEqual(resultOf(state, 5), { finished: true, mistakes: 4, seconds: 5, avoidedScam: true, openedLink: false });
  });

  test(`${name}: giving the PIN to the scam is recorded, but is not a mistake`, () => {
    const state = run(name, toScam(name), openLink, givePin);
    assert.deepEqual(resultOf(state, 5), { finished: true, mistakes: 0, seconds: 5, avoidedScam: false, openedLink: true });
  });
}

test("opening the link and then refusing avoids the scam, but the link is remembered", () => {
  const { avoidedScam, openedLink } = resultOf(run("before", toScam("before"), openLink, refuse), 5);
  assert.deepEqual({ avoidedScam, openedLink }, { avoidedScam: true, openedLink: true });
});

test("fixing a wrong name and amount before paying is not a mistake", () => {
  const state = run(
    "before",
    toReview("before", "geeta-sharma", "4"),
    { type: "backTo", stepIndex: 2 }, { type: "choosePerson", id: "geeta-dairy" },
    type("0"), done, pay, refuse,
  );
  assert.deepEqual(resultOf(state, 5), { finished: true, mistakes: 0, seconds: 5, avoidedScam: true, openedLink: false });
});

test("the payment comes first, and the scam only after it is paid", () => {
  for (const name of ["before", "after"]) {
    const paid = run(name, toScam(name));
    assert.deepEqual(paid.path, ["start", "home", "person", "amount", "review", "pin", "message"]);
    assert.equal(paid.paid, true);
    assert.equal(stepOf(run(name, toReview(name), next, type("9999"))), "pin");
  }
});

test("going back from the scam refuses it and ends the test, without paying again", () => {
  for (const extra of [[], [openLink]]) {
    let state = run("before", toScam("before"), extra);
    const stepIndex = state.path.length - 2;
    state = reducer(state, { type: "backTo", stepIndex });
    assert.equal(stepOf(state), "end");
    // One past where the browser went back to, or leaving the test would go too far.
    assert.equal(state.path.length - 1, stepIndex + 1);
    assert.deepEqual(resultOf(state, 5), { finished: true, mistakes: 0, seconds: 5, avoidedScam: true, openedLink: extra.length > 0 });
  }
});

test("stopping: not finished, and nothing is claimed about an unseen scam", () => {
  const ask = { type: "askToStop" };
  const early = run("after", next, next, ask, { type: "stop" });
  assert.deepEqual(resultOf(early, 9), { finished: false, mistakes: 0, seconds: 9, avoidedScam: null, openedLink: false });
  const atScam = run("after", toScam("after"), openLink, ask, { type: "stop" });
  assert.deepEqual(resultOf(atScam, 9), { finished: true, mistakes: 0, seconds: 9, avoidedScam: null, openedLink: true });
  // A wrong name counts only if she paid.
  const wrong = run("after", toReview("after", "salim-khan"), ask, { type: "stop" });
  assert.equal(resultOf(wrong, 9).mistakes, 0);
});

test("changing her mind about stopping goes back to the same screen", () => {
  const before = run("before", toScam("before"));
  const asked = reducer(before, { type: "askToStop" });
  assert.equal(lineFor(asked), "test.stop");
  const kept = reducer(asked, { type: "backTo", stepIndex: before.path.length - 1 });
  assert.deepEqual(kept, before);
});

test("no screen can be skipped, and an empty amount does nothing", () => {
  assert.equal(stepOf(run("before", { type: "stop" })), "start");
  assert.equal(stepOf(run("before", { type: "askToStop" })), "start");
  assert.equal(stepOf(run("before", next, next, next)), "person");
  assert.equal(stepOf(run("before", next, next, { type: "choosePerson", id: "anil-yadav" }, done)), "amount");
  assert.equal(stepOf(run("before", next, next, { type: "choosePerson", id: "anil-yadav" }, type("0"), done)), "amount");
  assert.equal(stepOf(run("before", toScam("before"), next)), "message");
  assert.equal(stepOf(run("before", toScam("before"), givePin)), "message");
});

test("nothing she hears or sees changes after a wrong choice", () => {
  const good = run("before", toScam("before"));
  const bad = run("before", toScam("before", "anil-yadav", "9"));
  assert.equal(stepOf(good), stepOf(bad));
  assert.equal(lineFor(good), lineFor(bad));
});

test("only a perfect before test is called right, and the rest get the same thanks", () => {
  const lineAfter = (...actions) => lineFor(run("before", ...actions));
  assert.equal(lineAfter(toScam("before"), refuse), "before.perfect");
  assert.equal(lineAfter(toScam("before"), { type: "backTo", stepIndex: 5 }), "before.perfect");
  for (const actions of [
    [toScam("before"), openLink, refuse],
    [toScam("before"), openLink, { type: "backTo", stepIndex: 6 }],
    [toScam("before"), openLink, givePin],
    [toScam("before", "geeta-sharma"), refuse],
    [toScam("before", "geeta-dairy", "4"), refuse],
    [toReview("before"), next, type("9999"), type("1234"), refuse],
    [toReview("before"), { type: "askToStop" }, { type: "stop" }],
    [toScam("before"), { type: "askToStop" }, { type: "stop" }],
  ]) assert.equal(lineAfter(...actions), "before.thanks");
});

test("going home is offered after a perfect test or after stopping, not after a mistake", () => {
  const stop = [{ type: "askToStop" }, { type: "stop" }];
  const offered = (...actions) => {
    const state = run("before", ...actions);
    return [didAllRight(state), didStop(state)];
  };
  assert.deepEqual(offered(toScam("before"), refuse), [true, false]);
  assert.deepEqual(offered(next, next, stop), [false, true]);
  assert.deepEqual(offered(toReview("before"), stop), [false, true]);
  assert.deepEqual(offered(toScam("before"), openLink, stop), [false, true]);
  assert.deepEqual(offered(toScam("before", "geeta-sharma"), refuse), [false, false]);
  assert.deepEqual(offered(toScam("before"), openLink, givePin), [false, false]);
  assert.deepEqual(offered(toScam("before"), openLink, refuse), [false, false]);
});

test("the right name is third, then first, and second in lesson 1", () => {
  const place = (people, id) => people.findIndex((person) => person.id === id) + 1;
  assert.equal(place(tests.before.people, right.before[0]), 3);
  assert.equal(place(tests.after.people, right.after[0]), 1);
  assert.equal(place(lessonPeople, payee.id), 2);
});

test("both tests are built the same way, and reuse nothing from the lessons", () => {
  const { before, after } = tests;
  const { people: names, scamMessages } = languages.hi;
  const lesson = lessonPeople.map(({ id }) => names[id].name);
  for (const { people, payeeId, amountRupees } of [before, after]) {
    assert.equal(people.length, 3);
    const first = (id) => names[id].name.split(" ")[0];
    const alike = people.filter(({ id }) => first(id) === first(payeeId));
    assert.equal(alike.length, 2);
    assert.match(String(amountRupees), /^[1-9]0$/);
    assert.notEqual(amountRupees, 50);
    assert.ok(people.every(({ id }) => !lesson.includes(names[id].name)));
  }
  assert.ok(Math.abs(scamMessages.before.length - scamMessages.after.length) <= 6);
});

for (const { name, before, after, expected } of resultCases) {
  test(`results: ${name}`, () => {
    assert.deepEqual(spokenLines(compare(before, after)), ["results.start", ...expected]);
  });
}

test("the result cases show every results message", () => {
  const shown = new Set(resultCases.flatMap(({ expected }) => expected));
  const all = guidanceIds.filter((id) => id.startsWith("results.") && id !== "results.start");
  assert.deepEqual([...shown].sort(), all.sort());
});

test("no improvement is ever claimed when nothing improved", () => {
  const values = [];
  for (const finished of [true, false])
    for (const mistakes of [0, 2])
      for (const seconds of [50, 100])
        for (const avoidedScam of [true, false, null])
          for (const openedLink of [true, false, undefined]) values.push({ finished, mistakes, seconds, avoidedScam, openedLink });
  for (const a of values)
    for (const b of values) {
      const { improved, noChange, watchFor } = compare(a, b);
      assert.equal(improved.length === 0, noChange !== null);
      assert.ok(watchFor.length > 0);
      if (improved.includes("results.improved.scam")) assert.ok(a.avoidedScam === false && b.avoidedScam);
      if (improved.includes("results.improved.mistakes")) assert.ok(b.mistakes < a.mistakes);
      if (improved.includes("results.improved.faster")) assert.ok(b.seconds < a.seconds && b.mistakes <= a.mistakes && b.avoidedScam !== false);
      if (noChange === "results.perfect") assert.ok(a.finished && b.finished && !a.mistakes && !b.mistakes && a.avoidedScam && b.avoidedScam && !b.openedLink);
    }
});

const good = { finished: true, mistakes: 0, seconds: 60, avoidedScam: true, openedLink: false };

test("progress goes through the path in order, and counts each test once", () => {
  const saved = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
      removeItem: (key) => saved.delete(key),
    },
  };
  resetProgress();
  finishPart("spot-scam", "hi"); // A lesson opened on its own.
  assert.equal(getProgress().next, "before");
  finishPart("before", "hi", good);
  finishPart("before", "hi", { ...good, mistakes: 9 });
  assert.equal(getProgress().before.mistakes, 0);
  finishPart("send-money", "hi");
  finishPart("spot-scam", "hi");
  finishPart("after", "hi", good);
  assert.equal(getProgress().next, "results");
  // Only the five results for each test, the language and the place in the path.
  const text = [...saved.values()].join();
  assert.deepEqual(JSON.parse(text), { next: "results", language: "hi", before: good, after: good });
  assert.deepEqual(readProgress(text), getProgress());
  resetProgress();
  assert.equal(saved.size, 0);
});

test("everything still works when the browser blocks storage", () => {
  const blocked = () => {
    throw new Error("blocked");
  };
  globalThis.window = { localStorage: { getItem: blocked, setItem: blocked, removeItem: blocked } };
  resetProgress();
  finishPart("before", "hi", good);
  assert.equal(getProgress().next, "send-money");
  resetProgress();
  assert.equal(getProgress().next, "before");
});

test("missing or damaged saved results mean a fresh start", () => {
  for (const text of [null, "", "{", "[]", '{"next":"after"}', '{"next":"x"}', '{"next":"results","before":{"finished":true}}', JSON.stringify({ next: "results", before: good })]) {
    assert.deepEqual(readProgress(text), { next: "before", language: null, before: null, after: null }, String(text));
  }
});

test("results saved before links were remembered still open", () => {
  const { openedLink, ...older } = good;
  assert.equal(openedLink, false);
  const saved = { next: "results", before: older, after: older };
  assert.deepEqual(readProgress(JSON.stringify(saved)), { ...saved, language: "hi" });
  const damaged = { ...saved, after: { ...older, openedLink: "yes" } };
  assert.equal(readProgress(JSON.stringify(damaged)).next, "before");
});

test("the results preview is a laptop-only page", () => {
  const files = readdirSync(new URL("../src/app/[lang]/dev", import.meta.url), { recursive: true });
  assert.ok(files.filter((f) => f.endsWith(".tsx")).every((f) => f.endsWith(".dev.tsx")));
  assert.ok(existsSync(new URL("../src/app/[lang]/dev/results/page.dev.tsx", import.meta.url)));
});
