"use client";

import { useReducer } from "react";
import { mainButton, plainButton } from "@/components/buttonStyles";
import { LessonFrame } from "@/components/LessonFrame";
import { guidance } from "@/lessons/guidance";
import { pickAnswer } from "@/lessons/helpAnswers";
import {
  type Choice,
  guidanceFor,
  initialState,
  reducer,
  stepOf,
} from "@/lessons/spotScam";
import { spotScamAnswers } from "@/lessons/spotScamHelp";
import { useLesson } from "@/lessons/useLesson";

const inRealLife = [
  "पिन मत डालिए",
  "उसे बंद कर दीजिए",
  "किसी भरोसे वाले से पूछिए",
  "पैसे चले गए हों, तो तुरंत 1930 पर फ़ोन कीजिए",
];

export function SpotScamLesson({ helpOn = true }: { helpOn?: boolean }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const step = stepOf(state);
  const guidanceId = guidanceFor(state);
  const { help, act, goBack, listenAgain } = useLesson({
    screen: `spot-scam.${step}`,
    stepIndex: state.path.length - 1,
    isFinished: step === "done",
    wrongTries: state.wrongTries,
    guidanceId,
    lineAfter:
      step === "done"
        ? "spot-scam.done.steps"
        : helpOn && step === "intro"
          ? "help.teach"
          : undefined,
    helpOn,
    answerFor: (question, lineOnScreen) =>
      pickAnswer(spotScamAnswers, question, step, lineOnScreen),
    dispatch,
  });

  /** Both choices always look the same, so the design never gives the answer away. */
  const choice = (id: Choice, label: string) => (
    <button
      type="button"
      className={`${plainButton} min-h-16 px-4 text-2xl`}
      onClick={() => act({ type: "choose", choice: id })}
    >
      {label}
    </button>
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

      {step === "message" && (
        <>
          <div className="rounded-2xl border-2 border-foreground/30 bg-white px-4 py-3">
            <p className="text-xl font-extrabold">अनजान नंबर</p>
            <p className="mt-1 text-2xl leading-snug">
              बधाई हो! आपने ₹2,000 जीते हैं। पैसे पाने के लिए लिंक खोलिए और पिन डालिए।
            </p>
          </div>
          {choice("open-link", "लिंक खोलें")}
          {choice("close-message", "संदेश बंद करें")}
        </>
      )}

      {step === "page" && (
        <>
          <div className="rounded-2xl border-2 border-foreground/30 bg-white px-4 py-5 text-center">
            <p className="text-5xl font-extrabold">₹2,000</p>
            <p className="mt-2 text-2xl leading-snug">पाने के लिए पिन डालिए</p>
          </div>
          {choice("refuse", "मना करें")}
          {choice("enter-pin", "पिन डालें")}
        </>
      )}

      {step === "rule" && (
        <>
          <p className="rounded-2xl bg-brand/10 px-4 py-6 text-center text-3xl leading-snug font-extrabold">
            क्या पैसे पाने के लिए पिन लगता है?
          </p>
          {choice("yes", "हाँ")}
          {choice("no", "नहीं")}
        </>
      )}

      {step === "done" && (
        <>
          <ol className="flex flex-col gap-2 rounded-2xl bg-brand/10 px-4 py-3 text-2xl leading-snug font-extrabold">
            {inRealLife.map((line, i) => (
              <li key={line} className="flex gap-3">
                <span className="text-brand">{i + 1}.</span>
                {line}
              </li>
            ))}
          </ol>
          <button type="button" className={mainButton} onClick={() => act({ type: "restart" })}>
            फिर से करें
          </button>
        </>
      )}
    </LessonFrame>
  );
}
