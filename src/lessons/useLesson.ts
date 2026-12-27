import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { GuidanceId } from "./guidance";
import type { HelpQuestion } from "./helpQuestions";
import type { HelpScreen } from "./helpScreens";
import { useDoubleTap } from "./useDoubleTap";
import { useGlow } from "./useGlow";
import { useHelp } from "./useHelp";
import { useStepHistory } from "./useStepHistory";
import { playLine, replayLine, stopOtherLines, stopVoice } from "./voice";

/** What every lesson can do, besides its own actions. */
type SharedAction = { type: "backTo"; stepIndex: number } | { type: "restart" };

type Destination = "/" | "/lessons/send-money" | "/lessons/spot-scam" | "/test/after" | "/results";

export type Stop = {
  /** True while "stop here?" is showing instead of the lesson. */
  isAsking: boolean;
  onAsk: () => void;
  onConfirm: () => void;
};

/** Everything the lessons share: voice, help, both back buttons and clearing up. */
export function useLesson<Action>({
  screen,
  stepIndex: lessonIndex,
  isFinished,
  wrongTries,
  guidanceId: lessonLine,
  lineAfter: lessonLineAfter,
  isSilent = false,
  helpOn,
  answerFor,
  dispatch,
}: {
  screen: HelpScreen | `test.${string}`;
  /** 0 on the first screen. Goes up by one with every screen after it. */
  stepIndex: number;
  isFinished: boolean;
  wrongTries: number;
  guidanceId: GuidanceId;
  /** Spoken straight after `guidanceId`. */
  lineAfter?: GuidanceId;
  /** True when the line is spoken only if she asks for it. */
  isSilent?: boolean;
  /** The one switch for the help button and its 10-second reminder. */
  helpOn: boolean;
  answerFor: (question: HelpQuestion, lineOnScreen: GuidanceId) => GuidanceId;
  dispatch: (action: Action | SharedAction) => void;
}) {
  const router = useRouter();
  /** Where to go after the end. The phone's back button goes home. */
  const destination = useRef<Destination>("/");
  const [stopping, setStopping] = useState<"no" | "asking" | "leaving">("no");
  const isStopping = stopping !== "no";
  // The question is one more screen on top of the lesson, which waits underneath.
  const stepIndex = lessonIndex + (isStopping ? 1 : 0);
  const isDoubleTap = useDoubleTap(`${screen}.${isStopping}`);
  const guidanceId = isStopping ? "test.stop" : lessonLine;
  const lineAfter = isStopping ? undefined : lessonLineAfter;

  const help = useHelp({
    enabled: helpOn && !isStopping,
    screen,
    // The question ends any help too, so the mic goes off.
    view: `${screen}.${wrongTries}${isStopping ? ".stop" : ""}`,
    guidanceId: lessonLine,
    answerFor,
  });

  // A spoken answer counts as voice, so only the earlier parts of help are open.
  const isHelpOpen = help !== null && help.phase !== "idle" && help.phase !== "answering";
  const isGlowing = useGlow(screen, isHelpOpen || isStopping);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen, isStopping]);

  useEffect(() => {
    if (isSilent) stopOtherLines(guidanceId);
    else playLine(guidanceId, ...(lineAfter ? [lineAfter] : []));
  }, [guidanceId, lineAfter, isSilent, wrongTries]);

  useEffect(() => stopVoice, []);

  // Next.js keeps a page's state after leaving it. Clear ours, so nothing
  // typed is kept and every visit starts from the beginning.
  useLayoutEffect(
    () => () => {
      dispatch({ type: "restart" });
      setStopping("no");
    },
    [dispatch],
  );

  useStepHistory({
    stepIndex,
    isFinished: isFinished || stopping === "leaving",
    onBackTo: (index) => {
      setStopping("no");
      if (index < lessonIndex) dispatch({ type: "backTo", stepIndex: index });
    },
    onLeaveFinished: () => {
      router.replace(destination.current);
      destination.current = "/";
    },
  });

  /** From the last screen only. Clears its steps from the browser's history first. */
  function leaveNow(href: Destination) {
    destination.current = href;
    window.history.go(-stepIndex);
  }

  const stop: Stop = {
    isAsking: isStopping,
    onAsk() {
      if (isDoubleTap()) return;
      // Nothing is lost by leaving a finished lesson, so there is nothing to ask.
      if (isFinished) leaveNow("/");
      else setStopping("asking");
    },
    onConfirm() {
      if (isDoubleTap() || stopping !== "asking") return;
      setStopping("leaving");
      leaveNow("/");
    },
  };

  return {
    help,
    stop,
    /** Always false on screens with a choice, and in a test from choosing the name on. */
    isGlowing,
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
      replayLine(guidanceId, ...(lineAfter ? [lineAfter] : []));
    },
    leaveNow,
    /** The same, for a button on the last screen. */
    leaveFor(href: Destination) {
      if (!isDoubleTap()) leaveNow(href);
    },
  };
}
