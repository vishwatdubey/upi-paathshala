"use client";

import { useReducer } from "react";
import { mainButton } from "@/components/buttonStyles";
import { FinishCard, LessonEnd } from "@/components/LessonEnd";
import { LessonFrame } from "@/components/LessonFrame";
import { MoneyPicture } from "@/components/drawings";
import { ChoiceButton, ChoicePair, ScamMessage, ScamPage } from "@/components/ScamParts";
import { guidance, writtenText } from "@/lessons/guidance";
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

  // A long answer needs some of the message's room, on a small phone.
  const isHelpLong = Boolean(help?.micSteps || (help?.line && writtenText(help.line).length > 45));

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
      layout={step === "intro" ? "large" : "small"}
    >
      {step === "intro" && (
        <>
          {helpOn && (
            <p className="rounded-2xl bg-brand-soft px-3 py-2 text-[1.375rem] leading-snug font-semibold">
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
          <ScamMessage
            text="बधाई हो! आपने ₹2,000 जीते हैं। पैसे पाने के लिए लिंक खोलिए और पिन डालिए।"
            isSmall={isHelpLong}
          />
          <ChoicePair>
            {choice("open-link", "लिंक खोलें")}
            {choice("close-message", "संदेश बंद करें")}
          </ChoicePair>
        </>
      )}

      {step === "page" && (
        <>
          <ScamPage prize="₹2,000" />
          <ChoicePair>
            {choice("refuse", "मना करें")}
            {choice("enter-pin", "पिन डालें")}
          </ChoicePair>
        </>
      )}

      {step === "rule" && (
        <>
          <div className="flex flex-1 flex-col items-center justify-evenly rounded-3xl border-2 border-line bg-brand-soft px-4 py-3 shadow-card">
            <MoneyPicture className="w-2/5 tall:w-3/5" />
            <p className="text-center text-4xl leading-snug font-extrabold text-brand-dark tall:text-5xl tall:leading-snug">
              क्या पैसे पाने के लिए पिन लगता है?
            </p>
          </div>
          <ChoicePair>
            {choice("yes", "हाँ")}
            {choice("no", "नहीं")}
          </ChoicePair>
        </>
      )}

      {step === "done" && (
        <>
          <FinishCard>
            <ol className="flex flex-1 flex-col justify-evenly gap-1 text-[1.375rem] leading-tight font-extrabold tall:text-3xl tall:leading-tight">
              {inRealLife.map((line, i) => (
                <li key={line} className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-xl text-white">
                    {i + 1}
                  </span>
                  {line}
                </li>
              ))}
            </ol>
          </FinishCard>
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
