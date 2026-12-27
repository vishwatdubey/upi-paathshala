import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { GuidanceId } from "./guidance";
import type { HelpQuestion } from "./helpQuestions";
import type { HelpScreen } from "./helpScreens";
import { useHelp } from "./useHelp";
import { useStepHistory } from "./useStepHistory";
import { playLine, replayLine, stopVoice } from "./voice";

/** Taps this soon after a new screen are the tail of a double tap. */
const DOUBLE_TAP_MS = 400;

/** What every lesson can do, besides its own actions. */
type SharedAction = { type: "backTo"; stepIndex: number } | { type: "restart" };

/** Everything the lessons share: voice, help, both back buttons and clearing up. */
export function useLesson<Action>({
  screen,
  stepIndex,
  isFinished,
  wrongTries,
  guidanceId,
  lineAfter,
  helpOn,
  answerFor,
  dispatch,
}: {
  screen: HelpScreen;
  /** 0 on the first screen. Goes up by one with every screen after it. */
  stepIndex: number;
  isFinished: boolean;
  wrongTries: number;
  guidanceId: GuidanceId;
  /** Spoken straight after `guidanceId`. */
  lineAfter?: GuidanceId;
  /** The one switch for the help button and its 10-second reminder. */
  helpOn: boolean;
  answerFor: (question: HelpQuestion, lineOnScreen: GuidanceId) => GuidanceId;
  dispatch: (action: Action | SharedAction) => void;
}) {
  const router = useRouter();
  const shownAt = useRef(0);
  const help = useHelp({
    enabled: helpOn,
    screen,
    view: `${screen}.${wrongTries}`,
    guidanceId,
    answerFor,
  });

  useEffect(() => {
    shownAt.current = performance.now();
    window.scrollTo(0, 0);
  }, [screen]);

  useEffect(() => {
    playLine(guidanceId, lineAfter);
  }, [guidanceId, lineAfter, wrongTries]);

  useEffect(() => stopVoice, []);

  // Next.js keeps a page's state after leaving it. Clear ours, so nothing
  // typed is kept and every visit starts from the beginning.
  useLayoutEffect(() => () => dispatch({ type: "restart" }), [dispatch]);

  useStepHistory({
    stepIndex,
    isFinished,
    onBackTo: (index) => dispatch({ type: "backTo", stepIndex: index }),
    onLeaveFinished: () => router.replace("/"),
  });

  function isDoubleTap() {
    return performance.now() - shownAt.current < DOUBLE_TAP_MS;
  }

  return {
    help,
    /** Without this, a double tap could skip a screen, even a safety check. */
    act(action: Action | SharedAction) {
      if (!isDoubleTap()) dispatch(action);
    },
    goBack() {
      if (stepIndex === 0) router.push("/");
      // Same path as the phone's own back button, so the two always agree.
      else if (!isDoubleTap()) window.history.back();
    },
    listenAgain() {
      help?.clear();
      replayLine(guidanceId, lineAfter);
    },
  };
}
