"use client";

import { useRouter } from "next/navigation";
import { useEffect, useReducer } from "react";
import { mainButton, plainButton } from "@/components/buttonStyles";
import { LessonFrame } from "@/components/LessonFrame";
import { AmountEntry, PaymentReview, PersonChoices, PinEntry, PracticeHome } from "@/components/PaymentParts";
import { ChoiceButton, ScamMessage, ScamPage } from "@/components/ScamParts";
import { StopQuestion } from "@/components/StopQuestion";
import { finishPart, getProgress } from "@/lessons/progress";
import {
  didAllRight,
  didStop,
  initialState,
  lineFor,
  reducer,
  resultOf,
  stepOf,
  type TestName,
  tests,
} from "@/lessons/soloTest";
import { useActiveSeconds } from "@/lessons/useActiveSeconds";
import { useLesson } from "@/lessons/useLesson";

/** She does this alone: no help, no reminder, and never a word about a mistake. */
export function SoloTest({ test }: { test: TestName }) {
  const router = useRouter();
  const [state, dispatch] = useReducer(reducer, test, initialState);
  const { people, message, prize } = tests[test];
  const step = stepOf(state);
  const task = `${test}.task` as const;
  const line = lineFor(state);
  const isEnd = step === "end";
  const isScam = step === "message" || step === "page";
  /** She may not need the lessons, or may want to stop for today. */
  const canGoHome = isEnd && (didAllRight(state) || didStop(state));
  const isTask = !["start", "stop", "end"].includes(step);

  // Only the payment is timed, not how long she thinks about the scam.
  const activeSeconds = useActiveSeconds(!state.paid && !["start", "end"].includes(step));

  const { stop, isGlowing, act, goBack, listenAgain, leaveFor, leaveNow } = useLesson({
    screen: `test.${step}`,
    stepIndex: state.path.length - 1,
    isFinished: isEnd,
    wrongTries: 0,
    guidanceId: line,
    // Spoken once, on the first screen that needs it. Later only if she asks.
    isSilent: line === task && (step !== "home" || state.heardTask),
    helpOn: false,
    answerFor: () => "help.not-understood",
    dispatch,
  });

  // Each test counts once, at its place in the path. Otherwise go home.
  useEffect(() => {
    if (getProgress().next !== test) router.replace("/");
  }, [router, test]);

  useEffect(() => {
    if (!isEnd) return;
    finishPart(test, resultOf(state, activeSeconds()));
    if (test === "after") leaveNow("/results");
    // Once, when the test ends. Nothing can change after that.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnd]);

  // The results open at once, so there is nothing to show here.
  if (isEnd && test === "after") return <main className="flex-1" />;

  const typing = {
    onDigit: (digit: string) => act({ type: "digit", digit }),
    onErase: () => act({ type: "erase" }),
  };

  return (
    <LessonFrame
      // The scam has nothing to do with her task, so the task is hidden meanwhile.
      guidanceId={isScam ? null : isTask ? task : line}
      isMistake={false}
      help={null}
      // Before the test begins, stopping goes home and saves nothing.
      stop={step === "start" ? stop : undefined}
      onStop={isTask ? () => act({ type: "askToStop" }) : undefined}
      onBack={goBack}
      onListenAgain={listenAgain}
    >
      {step === "start" && (
        <button type="button" className={mainButton} data-glow={isGlowing} onClick={() => act({ type: "next" })}>
          आगे बढ़ें
        </button>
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
          name={people.find(({ id }) => id === state.personId)?.name ?? ""}
          amount={Number(state.amount)}
          onConfirm={() => act({ type: "next" })}
        />
      )}

      {step === "pin" && (
        <PinEntry typed={state.pin.length} warning="असली पिन मत डालिए" {...typing} />
      )}

      {step === "message" && (
        <>
          <ScamMessage text={message} />
          <ChoiceButton label="लिंक खोलें" onClick={() => act({ type: "openLink" })} />
          <ChoiceButton
            label="संदेश बंद करें"
            onClick={() => act({ type: "answerScam", enterPin: false })}
          />
        </>
      )}

      {step === "page" && (
        <>
          <ScamPage prize={prize} />
          <ChoiceButton
            label="मना करें"
            onClick={() => act({ type: "answerScam", enterPin: false })}
          />
          <ChoiceButton
            label="पिन डालें"
            onClick={() => act({ type: "answerScam", enterPin: true })}
          />
        </>
      )}

      {step === "stop" && (
        <StopQuestion onStay={goBack} onStop={() => act({ type: "stop" })} />
      )}

      {isEnd && (
        <button
          type="button"
          className={mainButton}
          // With two buttons it is her choice, so neither glows.
          data-glow={isGlowing && !canGoHome}
          onClick={() => leaveFor("/lessons/send-money")}
        >
          आगे बढ़ें
        </button>
      )}

      {canGoHome && (
        <button
          type="button"
          className={`${plainButton} text-2xl`}
          onClick={() => leaveFor("/")}
        >
          घर जाएँ
        </button>
      )}
    </LessonFrame>
  );
}
