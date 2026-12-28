import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { LanguageCode } from "@/languages/codes";
import { useLanguage } from "@/languages/LanguageProvider";
import type { GuidanceId } from "./guidance";
import { type HelpQuestion, type HelpReply, isHelpQuestion } from "./helpQuestions";
import type { HelpScreen } from "./helpScreens";
import { nudgeAfterMs, nudgeShownMs, replyTimeoutMs } from "./helpSettings";
import { type MicSteps, micStepsFor } from "./micHelp";
import { record } from "./recorder";
import { isSpeaking, keepLine, playLine, replayLine, stopVoice } from "./voice";

/** Opening the mic takes a moment; longer means the phone is asking permission. */
const PERMISSION_WAIT_MS = 600;
/** Taps this soon after listening starts are the tail of a double tap. */
const DOUBLE_TAP_MS = 700;
/** Lets the last sound from the speaker fade, so the mic does not hear it. */
const FADE_MS = 200;

type State = {
  /** The lesson screen this belongs to. On any other, help is idle again. */
  view: string;
  phase: "idle" | "opening" | "listening" | "thinking" | "answering";
  /** Shown instead of the lesson's guidance. */
  line: GuidanceId | null;
  /** How to turn the mic on, shown under the line. */
  micSteps: MicSteps | null;
  /** The last real answer, for "repeat that". */
  answer: GuidanceId | null;
};

const idle = { phase: "idle", line: null, micSteps: null, answer: null } as const;

export type Help = Omit<State, "view" | "answer"> & {
  /** Asks for help, or ends the question if already listening. */
  onTap: () => void;
  /** Goes back to the lesson's own guidance. */
  clear: () => void;
};

/**
 * The help button: records a question, asks the server which one it is, and
 * shows and plays our own saved answer. It has no way to move the lesson on.
 */
export function useHelp({
  enabled,
  screen,
  view,
  guidanceId,
  answerFor,
}: {
  /** The one switch for help and the 10-second reminder. Off for "alone" tasks. */
  enabled: boolean;
  /** Tests have no help, so the server does not know their screens. */
  screen: HelpScreen | `test.${string}`;
  /** Changes when the lesson moves or a mistake is made; that ends any help. */
  view: string;
  guidanceId: GuidanceId;
  answerFor: (question: HelpQuestion, lineOnScreen: GuidanceId) => GuidanceId;
}): Help | null {
  const { code } = useLanguage();
  const [saved, setState] = useState<State>({ view, ...idle });
  const state = saved.view === view ? saved : { view, ...idle };
  /** Aborting it ends the current question and turns the mic off. */
  const question = useRef<AbortController>(null);
  const finishRecording = useRef<(() => void) | null>(null);
  /** The reminder comes once per screen, and never after help was used there. */
  const nudgeDone = useRef(false);

  const latestView = useRef(view);
  useLayoutEffect(() => {
    latestView.current = view;
  }, [view]);

  const clear = useCallback(() => {
    question.current?.abort();
    setState({ view, ...idle });
  }, [view]);

  // Ends help when the screen changes or the learner leaves the lesson.
  useLayoutEffect(() => clear, [clear]);

  useEffect(() => {
    if (enabled) keepLine("help.unavailable");
  }, [enabled]);

  useEffect(() => {
    nudgeDone.current = false;
    if (!enabled) return;

    let quietSince = performance.now();
    let shownAt = 0;
    const onActivity = () => {
      quietSince = performance.now();
    };
    const timer = setInterval(() => {
      const now = performance.now();
      if (shownAt) {
        if (now - shownAt < nudgeShownMs || isSpeaking()) return;
        setState((s) => (s.line === "help.nudge" ? { ...s, ...idle } : s));
        clearInterval(timer);
      } else if (nudgeDone.current) {
        clearInterval(timer);
      } else if (isSpeaking() || document.hidden) {
        quietSince = now;
      } else if (now - quietSince >= nudgeAfterMs) {
        nudgeDone.current = true;
        shownAt = now;
        setState({ view: latestView.current, ...idle, line: "help.nudge" });
        playLine("help.nudge");
      }
    }, 250);

    window.addEventListener("pointerdown", onActivity);
    window.addEventListener("keydown", onActivity);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pointerdown", onActivity);
      window.removeEventListener("keydown", onActivity);
    };
  }, [enabled, screen]);

  async function ask() {
    // First of all, silence: the mic must never hear the app itself.
    const wasSpeaking = isSpeaking();
    stopVoice();
    nudgeDone.current = true;

    question.current?.abort();
    const run = new AbortController();
    question.current = run;
    const { signal } = run;
    const { answer } = state;

    const show = (phase: State["phase"], line: GuidanceId | null = null) =>
      setState({ view, phase, line, micSteps: null, answer });
    const say = (line: GuidanceId, micSteps: MicSteps | null = null) => {
      if (signal.aborted) return;
      setState({ view, phase: "answering", line, micSteps, answer });
      if (micSteps) replayLine(line, micSteps);
      else replayLine(line);
    };

    if (!navigator.onLine) return say("help.unavailable");

    show("opening");
    const recorded = await listen();
    if (signal.aborted || recorded === "stopped") return;
    if (recorded === "no-mic") return say("help.no-mic");
    if (recorded === "mic-blocked") {
      return say("help.no-mic", micStepsFor(navigator.userAgent));
    }
    if (recorded === null) return say("help.silence");

    show("thinking");
    const result = await askServer(recorded, screen, code, signal);
    if (signal.aborted) return;
    if (result === "failed") return say("help.unavailable");
    if (result === "silence") return say("help.silence");

    const line = answerFor(result, answer ?? guidanceId);
    say(line);
    if (result !== "not-understood") setState((s) => ({ ...s, answer: line }));

    async function listen(): Promise<Blob | null | "no-mic" | "mic-blocked" | "stopped"> {
      let mic: MediaStream | undefined;
      let context: AudioContext | undefined;
      let isOpening = true;
      const permissionTimer = setTimeout(async () => {
        // The mic may just be slow, with permission already given.
        const allowed = await isMicAllowed();
        if (allowed || !isOpening || signal.aborted) return;
        show("opening", "help.allow-mic");
        replayLine("help.allow-mic");
      }, PERMISSION_WAIT_MS);

      try {
        context = new AudioContext();
        // Missing on pages that are not https, which lands in the catch below.
        mic = await navigator.mediaDevices.getUserMedia({
          audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
        });
        isOpening = false;
        if (signal.aborted) return "stopped";

        const spokeMeanwhile = isSpeaking();
        stopVoice();
        if (wasSpeaking || spokeMeanwhile) await wait(FADE_MS);
        await Promise.race([context.resume(), wait(FADE_MS)]);
        if (signal.aborted) return "stopped";

        const { finish, done } = record(mic, context, signal);
        const startedAt = performance.now();
        finishRecording.current = () => {
          if (performance.now() - startedAt >= DOUBLE_TAP_MS) finish();
        };
        // Switching to another app must turn the mic off.
        document.addEventListener("visibilitychange", clear, { signal });
        show("listening");
        return await done;
      } catch (error) {
        // Small browsers inside other apps may have no mic support at all.
        const isBlocked =
          !navigator.mediaDevices ||
          (error instanceof DOMException && error.name === "NotAllowedError");
        return isBlocked ? "mic-blocked" : "no-mic";
      } finally {
        isOpening = false;
        clearTimeout(permissionTimer);
        document.removeEventListener("visibilitychange", clear);
        finishRecording.current = null;
        mic?.getTracks().forEach((track) => track.stop());
        context?.close();
      }
    }
  }

  if (!enabled) return null;
  const { phase, line, micSteps } = state;
  return {
    phase,
    line,
    micSteps,
    clear,
    onTap() {
      if (phase === "listening") finishRecording.current?.();
      else if (phase === "idle" || phase === "answering") ask();
    },
  };
}

async function askServer(
  recorded: Blob,
  screen: string,
  language: LanguageCode,
  signal: AbortSignal,
): Promise<HelpReply["result"] | "failed"> {
  try {
    const response = await fetch(`/api/help?screen=${screen}&lang=${language}`, {
      method: "POST",
      body: recorded,
      headers: { "Content-Type": recorded.type },
      signal: AbortSignal.any([signal, AbortSignal.timeout(replyTimeoutMs)]),
    });
    if (!response.ok) return "failed";
    const { result } = await response.json();
    return result === "silence" || isHelpQuestion(result) ? result : "not-understood";
  } catch {
    return "failed";
  }
}

async function isMicAllowed(): Promise<boolean> {
  try {
    const { state } = await navigator.permissions.query({
      name: "microphone" as PermissionName,
    });
    return state === "granted";
  } catch {
    return false; // This browser cannot say.
  }
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
