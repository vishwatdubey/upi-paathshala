"use client";

import { useReducer } from "react";
import { mainButton, plainButton } from "@/components/buttonStyles";
import { LessonFrame } from "@/components/LessonFrame";
import { NumberPad } from "@/components/NumberPad";
import { PRACTICE_PIN } from "@/lessons/checks";
import { guidance } from "@/lessons/guidance";
import { pickAnswer } from "@/lessons/helpAnswers";
import {
  amountRupees,
  guidanceFor,
  initialState,
  payee,
  people,
  reducer,
  stepIndexOf,
} from "@/lessons/sendMoney";
import { sendMoneyAnswers } from "@/lessons/sendMoneyHelp";
import { useLesson } from "@/lessons/useLesson";

/** `helpOn` is the one switch for the help button and its 10-second reminder. */
export function SendMoneyLesson({ helpOn = true }: { helpOn?: boolean }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { step } = state;
  const guidanceId = guidanceFor(state);
  const { help, act, goBack, listenAgain } = useLesson({
    screen: `send-money.${step}`,
    stepIndex: stepIndexOf(state),
    isFinished: step === "done",
    wrongTries: state.wrongTries,
    guidanceId,
    // The first screen also teaches the help button.
    lineAfter: helpOn && step === "intro" ? "help.teach" : undefined,
    helpOn,
    answerFor: (question, lineOnScreen) =>
      pickAnswer(sendMoneyAnswers, question, step, lineOnScreen),
    dispatch,
  });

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
