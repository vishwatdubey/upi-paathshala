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
 */
export function useStepHistory(
  stepIndex: number,
  onBackTo: (stepIndex: number) => void,
) {
  const rewinding = useRef(false);
  const backTo = useRef(onBackTo);

  useEffect(() => {
    backTo.current = onBackTo;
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
      if (stepInHistory() < stepIndex) backTo.current(stepInHistory());
      else followLesson();
    }

    followLesson();
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [stepIndex]);
}
