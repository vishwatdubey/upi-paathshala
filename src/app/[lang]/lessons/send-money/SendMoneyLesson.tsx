"use client";

import { useReducer } from "react";
import { mainButton } from "@/components/buttonStyles";
import { FinishCard, LessonEnd } from "@/components/LessonEnd";
import { LessonFrame } from "@/components/LessonFrame";
import { AmountEntry, PaymentDone, PaymentReview, PersonChoices, PinEntry, PracticeHome } from "@/components/PaymentParts";
import { useText } from "@/languages/LanguageProvider";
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
  const { buttons, lines, people: names } = useText();
  /** She has already chosen the right name when the picture first shows. */
  const shop = { ...names[payee.id], isShop: true };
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
      layout={step === "intro" ? "large" : step === "amount" || step === "pin" ? "pad" : "small"}
    >
      {step === "intro" && (
        <>
          {helpOn && (
            <p className="rounded-2xl bg-brand-soft px-3 py-2 text-[1.375rem] leading-snug font-semibold">
              {lines["help.teach"].full}
            </p>
          )}
          <button type="button" className={mainButton} data-glow={isGlowing} onClick={() => act({ type: "next" })}>
            {buttons.next}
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
          payee={shop}
          amount={state.amount}
          onDone={() => act({ type: "submitAmount" })}
          {...typing}
        />
      )}

      {step === "review" && (
        <PaymentReview
          payee={shop}
          amount={amountRupees}
          isGlowing={isGlowing}
          onConfirm={() => act({ type: "next" })}
        />
      )}

      {step === "pin" && <PinEntry typed={state.pin.length} {...typing} />}

      {step === "done" && (
        <>
          <FinishCard>
            <PaymentDone payee={shop} amount={amountRupees} />
          </FinishCard>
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
