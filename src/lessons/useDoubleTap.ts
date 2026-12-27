import { useEffect, useRef } from "react";

/** Taps this soon after a new screen are the tail of a double tap. */
const DOUBLE_TAP_MS = 400;

/**
 * Says if a tap came too soon to be meant for this screen. Without it, the
 * second tap of a double tap presses whatever button is now under the finger.
 */
export function useDoubleTap(screen: string): () => boolean {
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = performance.now();
  }, [screen]);
  return () => performance.now() - shownAt.current < DOUBLE_TAP_MS;
}
