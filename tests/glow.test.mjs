// Tests when the one button may glow. The voice is a pretend player: no sound, no web calls.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { beforeEach, mock, test } from "node:test";
import { glowScreens } from "@/lessons/useGlow";
import { isVoiceBusy, onVoiceChange, replayLine, setVoiceLanguage, stopVoice } from "@/lessons/voice";

class PretendPlayer extends EventTarget {
  paused = true;
  ended = false;
  error = null;
  #src = "";
  get src() {
    return this.#src;
  }
  set src(src) {
    this.#src = src;
    this.paused = true;
    this.ended = false;
    this.error = null;
  }
  play() {
    this.paused = false;
    return new Promise((_, reject) => {
      this.refuse = () => {
        this.paused = true;
        reject(new Error("not allowed"));
      };
    });
  }
  pause() {
    this.paused = true;
  }
  send(name) {
    this.dispatchEvent(new Event(name));
  }
  finish() {
    this.ended = true;
    this.paused = true;
    this.send("pause");
    this.send("ended");
  }
}

let player;
globalThis.Audio = function Audio() {
  player = new PretendPlayer();
  return player;
};

mock.timers.enable({ apis: ["setTimeout"] });
beforeEach(() => stopVoice());

test("only screens with one button to go on may glow", () => {
  assert.deepEqual([...glowScreens], [
    "send-money.intro",
    "send-money.home",
    "send-money.review",
    "send-money.done",
    "spot-scam.intro",
    "spot-scam.done",
    "test.start",
    "test.home",
    "test.end",
    "results",
  ]);
});

test("in a test, nothing glows from choosing the name on", () => {
  const page = readFileSync(new URL("../src/app/[lang]/test/SoloTest.tsx", import.meta.url), "utf8");
  // The shared screens glow only if told to, and only the practice app's first is.
  assert.deepEqual(page.match(/<\w+ isGlowing=/g), ["<PracticeHome isGlowing="]);
  // Besides that: the first slide, and the ending when there is only one button.
  assert.equal(page.match(/data-glow=/g).length, 1);
  assert.deepEqual(page.match(/isGlowing: .*/g), ["isGlowing: isGlowing && !canGoHome,"]);
});

test("scam choices and the stop question cannot glow", () => {
  for (const file of ["ScamParts", "StopQuestion"]) {
    const code = readFileSync(new URL(`../src/components/${file}.tsx`, import.meta.url), "utf8");
    assert.doesNotMatch(code, /glow/i);
  }
});

test("the voice is busy until the last of its lines ends", () => {
  const heard = [];
  const stopListening = onVoiceChange(() => heard.push(isVoiceBusy()));
  replayLine("send-money.intro", "help.teach");
  player.send("playing");
  assert.equal(isVoiceBusy(), true);
  player.finish();
  assert.match(player.src, /help\.teach/);
  assert.ok(heard.every(Boolean), "no gap between the two lines");
  player.finish();
  assert.equal(isVoiceBusy(), false);
  assert.equal(heard.at(-1), false);
  stopListening();
});

test("replaying makes the voice busy again", () => {
  replayLine("send-money.home");
  player.finish();
  assert.equal(isVoiceBusy(), false);
  replayLine("send-money.home");
  assert.equal(isVoiceBusy(), true);
});

test("a missing file or a refused sound counts as done", async () => {
  replayLine("send-money.intro", "help.teach");
  player.error = { code: 4 };
  player.send("error");
  assert.equal(isVoiceBusy(), false);

  replayLine("send-money.home");
  assert.equal(isVoiceBusy(), true);
  player.refuse();
  await new Promise(setImmediate);
  assert.equal(isVoiceBusy(), false);
});

test("a line that never starts counts as done, unless it starts later", () => {
  replayLine("send-money.home");
  mock.timers.tick(4_900);
  assert.equal(isVoiceBusy(), true);
  mock.timers.tick(200);
  assert.equal(isVoiceBusy(), false);
  player.send("playing");
  assert.equal(isVoiceBusy(), true);
  mock.timers.tick(60_000);
  assert.equal(isVoiceBusy(), true, "a long line is not cut short");
});

test("a line cut off by a newer one does not end the newer one", async () => {
  replayLine("send-money.home");
  const { refuse } = player;
  replayLine("send-money.review");
  refuse();
  player.paused = false; // Only the old attempt was refused.
  await new Promise(setImmediate);
  assert.equal(isVoiceBusy(), true);
});

test("each language plays its own audio", () => {
  replayLine("send-money.home");
  assert.equal(player.src, "/audio/hi/send-money.home.mp3");
  setVoiceLanguage("another");
  replayLine("send-money.home");
  assert.equal(player.src, "/audio/another/send-money.home.mp3");
  setVoiceLanguage("hi");
});
