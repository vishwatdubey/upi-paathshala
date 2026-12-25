import { useEffect, useRef } from "react";

const KEY = "lessonStep";

function stepInHistory(): number {
  const saved: unknown = window.history.state?.[KEY];
  return typeof saved === "number" ? saved : 0;
}

/**
 * Gives every lesson step its own browser history entry, so the phone's own
 * back button goes back one step. The lesson decides which step is showing;
 * history only follows it. So the browser's forward button, or a reload, can
 * never jump past a check: history is moved back to match the lesson.
 *
 * Once the lesson is finished, going back leaves it instead: history returns to
 * the lesson's first entry, and `onLeaveFinished` replaces that with another page.
 */
export function useStepHistory(lesson: {
  stepIndex: number;
  isFinished: boolean;
  onBackTo: (stepIndex: number) => void;
  onLeaveFinished: () => void;
}) {
  const { stepIndex, isFinished } = lesson;
  const rewinding = useRef(false);
  const latest = useRef(lesson);

  useEffect(() => {
    latest.current = lesson;
  });

  useEffect(() => {
    function followLesson() {
      const saved = stepInHistory();
      if (saved < stepIndex) {
        window.history.pushState({ [KEY]: stepIndex }, "");
      } else if (saved > stepIndex && !rewinding.current) {
        rewinding.current = true;
        window.history.go(stepIndex - saved);
      }
    }

    function onPopState() {
      rewinding.current = false;
      const saved = stepInHistory();
      if (saved >= stepIndex) followLesson();
      else if (!isFinished) latest.current.onBackTo(saved);
      else if (saved > 0) window.history.go(-saved);
      else latest.current.onLeaveFinished();
    }

    followLesson();
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [stepIndex, isFinished]);
}
