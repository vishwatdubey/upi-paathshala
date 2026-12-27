"use client";

import { useReducer } from "react";
import { mainButton } from "@/components/buttonStyles";
import { LessonEnd } from "@/components/LessonEnd";
import { LessonFrame } from "@/components/LessonFrame";
import { AmountEntry, PaymentReview, PersonChoices, PinEntry, PracticeHome } from "@/components/PaymentParts";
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
import { useNextPart } from "@/lessons/useNextPart";

/** `helpOn` is the one switch for the help button and its 10-second reminder. */
export function SendMoneyLesson({ helpOn = true }: { helpOn?: boolean }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { step } = state;
  const guidanceId = guidanceFor(state);
  const hasNext = useNextPart("send-money", step === "done") === "spot-scam";
  const { help, stop, isGlowing, act, goBack, listenAgain, leaveFor } = useLesson({
    screen: `send-money.${step}`,
    stepIndex: stepIndexOf(state),
    isFinished: step === "done",
    wrongTries: state.wrongTries,
    guidanceId,
    // The first screen also teaches the help button.
    lineAfter: helpOn && step === "intro" ? "help.teach" : undefined,
    helpOn,
    answerFor: (question, lineOnScreen) =>
      // With "go on" showing at the end, the first screen's answer fits better.
      hasNext && step === "done" && question === "press-now"
        ? "send-money.help.press-now.intro"
        : pickAnswer(sendMoneyAnswers, question, step, lineOnScreen),
    dispatch,
  });

  const typing = {
    onDigit: (digit: string) => act({ type: "digit", digit }),
    onErase: () => act({ type: "erase" }),
  };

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

      {step === "home" && (
        <PracticeHome isGlowing={isGlowing} onSend={() => act({ type: "next" })} />
      )}

      {step === "person" && (
        <PersonChoices people={people} onChoose={(id) => act({ type: "choosePerson", id })} />
      )}

      {step === "amount" && (
        <AmountEntry
          amount={state.amount}
          onDone={() => act({ type: "submitAmount" })}
          {...typing}
        />
      )}

      {step === "review" && (
        <PaymentReview
          name={payee.name}
          amount={amountRupees}
          isGlowing={isGlowing}
          onConfirm={() => act({ type: "next" })}
        />
      )}

      {step === "pin" && <PinEntry typed={state.pin.length} {...typing} />}

      {step === "done" && (
        <>
          <div className="rounded-2xl bg-brand/10 px-4 py-6 text-center">
            <p aria-hidden="true" className="text-6xl font-extrabold text-brand">
              ✓
            </p>
            <p className="mt-2 text-2xl font-extrabold">{payee.name}</p>
            <p className="text-4xl font-extrabold">₹{amountRupees}</p>
          </div>
          <LessonEnd
            isGlowing={isGlowing}
            onNext={hasNext ? () => leaveFor("/lessons/spot-scam") : null}
            onAgain={() => act({ type: "restart" })}
          />
        </>
      )}
    </LessonFrame>
  );
}
