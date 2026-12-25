"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useReducer, useRef } from "react";
import { mainButton, plainButton } from "@/components/buttonStyles";
import { LessonFrame } from "@/components/LessonFrame";
import { NumberPad } from "@/components/NumberPad";
import { PRACTICE_PIN } from "@/lessons/checks";
import { guidance } from "@/lessons/guidance";
import {
  type Action,
  amountRupees,
  guidanceFor,
  initialState,
  payee,
  people,
  reducer,
  stepIndexOf,
} from "@/lessons/sendMoney";
import { answerFor } from "@/lessons/sendMoneyHelp";
import { useHelp } from "@/lessons/useHelp";
import { useStepHistory } from "@/lessons/useStepHistory";
import { playLine, replayLine, stopVoice } from "@/lessons/voice";

/** Taps this soon after a new screen are the tail of a double tap. */
const DOUBLE_TAP_MS = 400;

/** `helpOn` is the one switch for the help button and its 10-second reminder. */
export function SendMoneyLesson({ helpOn = true }: { helpOn?: boolean }) {
  const router = useRouter();
  const [state, dispatch] = useReducer(reducer, initialState);
  const shownAt = useRef(0);
  const { step, wrongTries } = state;
  const guidanceId = guidanceFor(state);
  /** The first screen also teaches the help button. */
  const lineAfter = helpOn && step === "intro" ? "help.teach" : undefined;

  const help = useHelp({
    enabled: helpOn,
    screen: `send-money.${step}`,
    view: `${step}.${wrongTries}`,
    guidanceId,
    answerFor: (question, lineOnScreen) => answerFor(question, step, lineOnScreen),
  });

  useEffect(() => {
    shownAt.current = performance.now();
    window.scrollTo(0, 0);
  }, [step]);

  useEffect(() => {
    playLine(guidanceId, lineAfter);
  }, [guidanceId, lineAfter, wrongTries]);

  useEffect(() => stopVoice, []);

  // Next.js keeps a page's state after leaving it. Clear ours, so nothing
  // typed is kept and every visit starts from the beginning.
  useLayoutEffect(() => () => dispatch({ type: "restart" }), []);

  useStepHistory({
    stepIndex: stepIndexOf(state),
    isFinished: step === "done",
    onBackTo: (stepIndex) => dispatch({ type: "backTo", stepIndex }),
    onLeaveFinished: () => router.replace("/"),
  });

  function isDoubleTap() {
    return performance.now() - shownAt.current < DOUBLE_TAP_MS;
  }

  /** Without this, a double tap could skip a screen, even the safety check. */
  function act(action: Action) {
    if (isDoubleTap()) return;
    dispatch(action);
  }

  function goBack() {
    if (step === "intro") router.push("/");
    // Same path as the phone's own back button, so the two always agree.
    else if (!isDoubleTap()) window.history.back();
  }

  function listenAgain() {
    help?.clear();
    replayLine(guidanceId, lineAfter);
  }

  const numberPad = (
    <NumberPad
      onDigit={(digit) => act({ type: "digit", digit })}
      onErase={() => act({ type: "erase" })}
    />
  );

  return (
    <LessonFrame
      guidanceId={guidanceId}
      isMistake={state.mistake}
      help={help}
      onBack={goBack}
      onListenAgain={listenAgain}
    >
      {step === "intro" && (
        <>
          {helpOn && (
            <p className="rounded-2xl bg-brand/10 px-4 py-4 text-[1.375rem] leading-snug font-semibold">
              {guidance["help.teach"]}
            </p>
          )}
          <button type="button" className={mainButton} onClick={() => act({ type: "next" })}>
            आगे बढ़ें
          </button>
        </>
      )}

      {step === "home" && (
        <>
          <div className="rounded-2xl bg-brand/10 px-4 py-6 text-center">
            <p className="text-2xl font-extrabold text-brand-dark">अभ्यास ऐप</p>
            <p className="mt-1 text-xl">यहाँ सब कुछ नकली है</p>
          </div>
          <button type="button" className={mainButton} onClick={() => act({ type: "next" })}>
            पैसे भेजें
          </button>
        </>
      )}

      {step === "person" &&
        people.map((person) => (
          <button
            key={person.id}
            type="button"
            className={`${plainButton} flex min-h-18 items-center gap-4 px-4 text-left text-2xl`}
            onClick={() => act({ type: "choosePerson", id: person.id })}
          >
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white"
            >
              {person.initial}
            </span>
            {person.name}
          </button>
        ))}

      {step === "amount" && (
        <>
          <output
            aria-label="रकम"
            className="block text-center text-5xl leading-none font-extrabold"
          >
            ₹{state.amount}
          </output>
          {numberPad}
          <button type="button" className={mainButton} onClick={() => act({ type: "submitAmount" })}>
            आगे बढ़ें
          </button>
        </>
      )}

      {step === "review" && (
        <>
          <dl className="rounded-2xl border-2 border-brand bg-white px-4 py-4">
            <dt className="text-xl">नाम</dt>
            <dd className="text-3xl font-extrabold">{payee.name}</dd>
            <dt className="mt-3 text-xl">रकम</dt>
            <dd className="text-4xl font-extrabold">₹{amountRupees}</dd>
          </dl>
          <button type="button" className={mainButton} onClick={() => act({ type: "next" })}>
            सही है
          </button>
        </>
      )}

      {step === "pin" && (
        <>
          <p className="rounded-2xl bg-practice px-4 py-1 text-center text-2xl font-extrabold">
            अभ्यास पिन: {PRACTICE_PIN}
          </p>
          <div
            role="img"
            aria-label={`${PRACTICE_PIN.length} में से ${state.pin.length} अंक डाले`}
            className="flex justify-center gap-5"
          >
            {Array.from(PRACTICE_PIN, (_, i) => (
              <span
                key={i}
                className={`size-6 rounded-full border-3 border-brand ${
                  i < state.pin.length ? "bg-brand" : "bg-white"
                }`}
              />
            ))}
          </div>
          {numberPad}
        </>
      )}

      {step === "done" && (
        <>
          <div className="rounded-2xl bg-brand/10 px-4 py-6 text-center">
            <p aria-hidden="true" className="text-6xl font-extrabold text-brand">
              ✓
            </p>
            <p className="mt-2 text-2xl font-extrabold">{payee.name}</p>
            <p className="text-4xl font-extrabold">₹{amountRupees}</p>
          </div>
          <button type="button" className={mainButton} onClick={() => act({ type: "restart" })}>
            फिर से करें
          </button>
        </>
      )}
    </LessonFrame>
  );
}
