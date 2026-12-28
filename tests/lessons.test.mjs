// Tests the lessons' fixed rules and saved lines. No web calls.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { guidance, spokenText, writtenText } from "@/lessons/guidance";
import { pickAnswer } from "@/lessons/helpAnswers";
import { helpQuestions } from "@/lessons/helpQuestions";
import { helpScreens } from "@/lessons/helpScreens";
import { micStepsFor, writtenMicSteps } from "@/lessons/micHelp";
import { steps as sendMoneySteps } from "@/lessons/sendMoney";
import { sendMoneyAnswers } from "@/lessons/sendMoneyHelp";
import { guidanceFor, initialState, reducer, stepOf, steps } from "@/lessons/spotScam";
import { spotScamAnswers } from "@/lessons/spotScamHelp";
import { pickQuestion } from "@/server/help/pickQuestion";
import { questionMeanings, screenMeanings } from "@/server/help/prismGuide";

const next = { type: "next" };
const choose = (choice) => ({ type: "choose", choice });
const play = (...actions) => actions.reduce(reducer, initialState);

test("scam lesson: closing the message goes straight to the question", () => {
  const state = play(next, choose("close-message"));
  assert.deepEqual(state.path, ["intro", "message", "rule"]);
  assert.equal(stepOf(reducer(state, choose("no"))), "done");
});

test("scam lesson: opening the link, then refusing", () => {
  const state = play(next, choose("open-link"), choose("refuse"), choose("no"));
  assert.deepEqual(state.path, ["intro", "message", "page", "rule", "done"]);
  assert.equal(state.wrongTries, 0);
});

test("scam lesson: entering the PIN explains and lets her try again", () => {
  let state = play(next, choose("open-link"), choose("enter-pin"));
  assert.equal(guidanceFor(state), "spot-scam.page.wrong");
  state = reducer(state, choose("enter-pin"));
  assert.equal(state.wrongTries, 2);
  state = reducer(state, choose("refuse"));
  assert.equal(guidanceFor(state), "spot-scam.rule");
});

test("scam lesson: a wrong answer to the question explains and stays", () => {
  const state = play(next, choose("close-message"), choose("yes"));
  assert.equal(guidanceFor(state), "spot-scam.rule.wrong");
  assert.equal(stepOf(reducer(state, choose("no"))), "done");
});

test("scam lesson: no screen can be skipped", () => {
  for (const choice of ["no", "refuse", "close-message"]) {
    assert.equal(stepOf(play(choose(choice))), "intro");
  }
  assert.equal(stepOf(play(next, next)), "message");
  assert.equal(stepOf(play(next, choose("open-link"), choose("no"))), "page");
  assert.equal(stepOf(play(next, choose("close-message"), next)), "rule");
  assert.equal(stepOf(play(next, { type: "backTo", stepIndex: 4 })), "message");
});

test("scam lesson: back goes to the screen she came from", () => {
  const back = { type: "backTo", stepIndex: 1 };
  assert.equal(stepOf(play(next, choose("close-message"), back)), "message");
  assert.equal(stepOf(play(next, choose("open-link"), choose("refuse"), { ...back, stepIndex: 2 })), "page");
});

test("every question has an answer with a saved line on every screen", () => {
  for (const [name, answers, lessonSteps] of [
    ["send-money", sendMoneyAnswers, sendMoneySteps],
    ["spot-scam", spotScamAnswers, steps],
  ]) {
    for (const step of lessonSteps) {
      for (const question of helpQuestions) {
        const line = pickAnswer(answers, question, step, `${name}.${step}`);
        assert.ok(guidance[line], `${name}.${step}: ${question}`);
        if (question !== "not-understood") assert.notEqual(line, "help.not-understood");
      }
    }
  }
});

test("losing real money gets the 1930 answer on every screen of both lessons", () => {
  for (const step of sendMoneySteps) {
    assert.equal(pickAnswer(sendMoneyAnswers, "lost-money", step), "help.lost-money");
  }
  for (const step of steps) {
    assert.equal(pickAnswer(spotScamAnswers, "lost-money", step), "help.lost-money");
  }
});

test("lost money is never answered as a practice mistake", () => {
  const pick = (choice, probabilities) => pickQuestion({ choice, probabilities });
  assert.equal(pick("mistake", { mistake: 0.9, "lost-money": 0.01 }), "mistake");
  assert.equal(pick("mistake", { mistake: 0.9, "lost-money": 0.05 }), "lost-money");
  assert.equal(pick("mistake", { mistake: 0.5, "lost-money": 0.45 }), "lost-money");
  assert.equal(pick("mistake", { mistake: 0.9 }), "lost-money");
  assert.equal(pick("lost-money", { "lost-money": 0.9, mistake: 0.1 }), "lost-money");
});

test("the AI is told about every question and screen", () => {
  assert.deepEqual(
    Object.keys(questionMeanings).sort(),
    helpQuestions.filter((q) => q in questionMeanings).sort(),
  );
  assert.equal(Object.keys(questionMeanings).length, helpQuestions.length);
  assert.deepEqual(Object.keys(screenMeanings).sort(), [...helpScreens].sort());
});

test("every line has its audio file", () => {
  for (const id of Object.keys(guidance)) {
    assert.ok(existsSync(new URL(`../public/audio/${id}.mp3`, import.meta.url)), id);
  }
});

test("no line says a PIN is only for sending money", () => {
  for (const [id, line] of Object.entries(guidance)) {
    assert.ok(!/पिन सिर्फ़ पैसे|सिर्फ़ पैसे भेजने/.test(line), id);
  }
});

test("mic steps fit the browser", () => {
  const android = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko)";
  const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)";
  const windows = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)";
  const cases = [
    [`${android} Chrome/143.0.0.0 Mobile Safari/537.36`, "help.mic.android"],
    [`${android} SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36`, null],
    ["Mozilla/5.0 (Linux; Android 16; Pixel 7a; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36", "help.mic.in-app"],
    [`${iphone} Version/18.5 Mobile/15E148 Safari/604.1`, "help.mic.iphone"],
    [`${iphone} CriOS/143.0.0.0 Mobile/15E148 Safari/604.1`, null],
    [`${iphone} Mobile/15E148`, "help.mic.in-app"],
    [`${windows} Chrome/143.0.0.0 Safari/537.36`, null],
  ];
  for (const [userAgent, expected] of cases) assert.equal(micStepsFor(userAgent), expected, userAgent);
  for (const id of Object.keys(writtenMicSteps)) assert.ok(guidance[id]);
});

test("every number she has to use is also written in digits", () => {
  const digits = {
    पचास: "50", चालीस: "40", साठ: "60", "पाँच सौ": "500", "छह सौ": "600", "दो हज़ार": "2,000",
    "एक नौ तीन शून्य": "1930", "एक, दो, तीन, चार": "1234", "पाँच दबाइए": null, "फिर शून्य": "0",
  };
  for (const [id, line] of Object.entries(guidance)) {
    const text = line.normalize("NFD");
    for (const [words, number] of Object.entries(digits)) {
      const from = text.split(words.normalize("NFD"));
      if (number) for (const rest of from.slice(1)) assert.ok(rest.startsWith(` (${number})`), `${id}: ${words}`);
      else assert.equal(from.length, 1, id);
    }
    // Any other amount of money needs its digits too.
    assert.doesNotMatch(text, /(सौ|हज\u093cार|लाख) रुपये/, id);
  }
});

test("the digits are only written: the saved audio still matches every line", () => {
  const record = JSON.parse(readFileSync(new URL("../scripts/voice-record.json", import.meta.url), "utf8"));
  for (const [id, line] of Object.entries(guidance)) {
    assert.equal(record[id].text, spokenText(line), id);
    assert.doesNotMatch(spokenText(line), /\d/, id);
  }
});

test("only the scam message's line is written shorter, and it is part of what is spoken", () => {
  const shorter = Object.keys(guidance).filter((id) => writtenText(id) !== guidance[id]);
  assert.deepEqual(shorter, ["spot-scam.message"]);
  assert.equal(writtenText("spot-scam.message"), "क्या करना ठीक रहेगा?");
  assert.ok(guidance["spot-scam.message"].endsWith(writtenText("spot-scam.message")));
});

test("no shop picture where it would give the right name away", () => {
  const read = (file) => readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8");
  assert.doesNotMatch(read("app/test/SoloTest.tsx"), /isShop|ShopPicture/);
  const choices = read("components/PaymentParts.tsx").match(/function PersonChoices[\s\S]*?\n}\n/)[0];
  assert.doesNotMatch(choices, /isShop|ShopPicture|PayeePicture/);
});
