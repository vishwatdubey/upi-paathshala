"use client";

import { useReducer } from "react";
import { mainButton } from "@/components/buttonStyles";
import { LessonEnd } from "@/components/LessonEnd";
import { LessonFrame } from "@/components/LessonFrame";
import { ChoiceButton, ScamMessage, ScamPage } from "@/components/ScamParts";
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
import { useNextPart } from "@/lessons/useNextPart";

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
  const hasNext = useNextPart("spot-scam", step === "done") === "after";
  const { help, stop, isGlowing, act, goBack, listenAgain, leaveFor } = useLesson({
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
      // With "go on" showing at the end, the first screen's answer fits better.
      hasNext && step === "done" && question === "press-now"
        ? "send-money.help.press-now.intro"
        : pickAnswer(spotScamAnswers, question, step, lineOnScreen),
    dispatch,
  });

  const choice = (id: Choice, label: string) => (
    <ChoiceButton label={label} onClick={() => act({ type: "choose", choice: id })} />
  );

  return (
    <LessonFrame
      guidanceId={guidanceId}
      isMistake={state.mistake}
      help={help}
      stop={stop}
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
          <button type="button" className={mainButton} data-glow={isGlowing} onClick={() => act({ type: "next" })}>
            आगे बढ़ें
          </button>
        </>
      )}

      {step === "message" && (
        <>
          <ScamMessage text="बधाई हो! आपने ₹2,000 जीते हैं। पैसे पाने के लिए लिंक खोलिए और पिन डालिए।" />
          {choice("open-link", "लिंक खोलें")}
          {choice("close-message", "संदेश बंद करें")}
        </>
      )}

      {step === "page" && (
        <>
          <ScamPage prize="₹2,000" />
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
          <LessonEnd
            isGlowing={isGlowing}
            onNext={hasNext ? () => leaveFor("/test/after") : null}
            onAgain={() => act({ type: "restart" })}
          />
        </>
      )}
    </LessonFrame>
  );
}
