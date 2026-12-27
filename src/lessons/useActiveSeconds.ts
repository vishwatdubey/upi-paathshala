import { useCallback, useEffect, useRef } from "react";

/**
 * Seconds spent while `running`, not counting time when the page is hidden, such
 * as during a phone call. Starts from zero each time `running` becomes true.
 */
export function useActiveSeconds(running: boolean): () => number {
  const total = useRef(0);
  /** Null while paused. */
  const since = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const pause = () => {
      if (since.current !== null) total.current += performance.now() - since.current;
      since.current = null;
    };
    const follow = () => {
      pause();
      if (!document.hidden) since.current = performance.now();
    };
    total.current = 0;
    follow();
    document.addEventListener("visibilitychange", follow);
    return () => {
      pause();
      document.removeEventListener("visibilitychange", follow);
    };
  }, [running]);

  return useCallback(() => {
    const now = since.current === null ? 0 : performance.now() - since.current;
    return (total.current + now) / 1000;
  }, []);
}
