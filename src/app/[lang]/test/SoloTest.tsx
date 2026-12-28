"use client";

import { useRouter } from "next/navigation";
import { useEffect, useReducer } from "react";
import { mainButton } from "@/components/buttonStyles";
import { EndButtons } from "@/components/LessonEnd";
import { LessonFrame } from "@/components/LessonFrame";
import { AmountEntry, PaymentReview, PersonChoices, PinEntry, PracticeHome } from "@/components/PaymentParts";
import { ChoiceButton, ChoicePair, ScamMessage, ScamPage } from "@/components/ScamParts";
import { StopQuestion } from "@/components/StopQuestion";
import { useLanguage } from "@/languages/LanguageProvider";
import { finishPart, getProgress } from "@/lessons/progress";
import {
  didAllRight,
  didStop,
  initialState,
  lineFor,
  reducer,
  resultOf,
  stepOf,
  type Step,
  type TestName,
  tests,
} from "@/lessons/soloTest";
import { useActiveSeconds } from "@/lessons/useActiveSeconds";
import { useLesson } from "@/lessons/useLesson";

/** Every ending looks the same, so the picture never says how she did. */
function layoutOf(step: Step) {
  if (step === "start" || step === "stop") return "large";
  if (step === "end") return "festive";
  return step === "amount" || step === "pin" ? "pad" : "small";
}

/** She does this alone: no help, no reminder, and never a word about a mistake. */
export function SoloTest({ test }: { test: TestName }) {
  const router = useRouter();
  const { code, text } = useLanguage();
  const { buttons, screen, scamMessages, people: names } = text;
  const [state, dispatch] = useReducer(reducer, test, initialState);
  const { people, prize } = tests[test];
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
    finishPart(test, code, resultOf(state, activeSeconds()));
    if (test === "after") leaveNow("/results");
    // Once, when the test ends. Nothing can change after that.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnd]);

  // The results open at once, so there is nothing to show here.
  if (isEnd && test === "after") return <main className="flex-1" />;

  /** Whoever she chose, right or wrong, shown the same way. */
  const chosen = people.find(({ id }) => id === state.personId);
  const payee = chosen ? names[chosen.id] : { name: "", initial: "" };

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
      layout={layoutOf(step)}
    >
      {step === "start" && (
        <button type="button" className={mainButton} data-glow={isGlowing} onClick={() => act({ type: "next" })}>
          {buttons.next}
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
          payee={payee}
          amount={state.amount}
          onDone={() => act({ type: "submitAmount" })}
          {...typing}
        />
      )}

      {step === "review" && (
        <PaymentReview
          payee={payee}
          amount={Number(state.amount)}
          onConfirm={() => act({ type: "next" })}
        />
      )}

      {step === "pin" && (
        <PinEntry typed={state.pin.length} warning={screen.notRealPin} {...typing} />
      )}

      {step === "message" && (
        <>
          <ScamMessage text={scamMessages[test]} />
          <ChoicePair>
            <ChoiceButton label={buttons.openLink} onClick={() => act({ type: "openLink" })} />
            <ChoiceButton
              label={buttons.closeMessage}
              onClick={() => act({ type: "answerScam", enterPin: false })}
            />
          </ChoicePair>
        </>
      )}

      {step === "page" && (
        <>
          <ScamPage prize={prize} />
          <ChoicePair>
            <ChoiceButton
              label={buttons.refuse}
              onClick={() => act({ type: "answerScam", enterPin: false })}
            />
            <ChoiceButton
              label={buttons.enterPin}
              onClick={() => act({ type: "answerScam", enterPin: true })}
            />
          </ChoicePair>
        </>
      )}

      {step === "stop" && (
        <StopQuestion onStay={goBack} onStop={() => act({ type: "stop" })} />
      )}

      {isEnd && (
        <EndButtons
          main={{
            label: buttons.next,
            // With two buttons it is her choice, so neither glows.
            isGlowing: isGlowing && !canGoHome,
            onClick: () => leaveFor("/lessons/send-money"),
          }}
          other={canGoHome ? { label: buttons.home, onClick: () => leaveFor("/") } : null}
        />
      )}
    </LessonFrame>
  );
}
