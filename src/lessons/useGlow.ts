import { useEffect, useState, useSyncExternalStore } from "react";
import type { HelpScreen } from "./helpScreens";
import { isVoiceBusy, onVoiceChange } from "./voice";

/**
 * The only screens where the button may glow: one button moves the lesson on,
 * and there is nothing to choose or type first. A glow anywhere else could give
 * an answer away, so new screens stay off until they are added here. The tests
 * must never be here, because they have no hints.
 */
export const glowScreens: ReadonlySet<string> = new Set<HelpScreen>([
  "send-money.intro",
  "send-money.home",
  "send-money.review",
  "send-money.done",
  "spot-scam.intro",
  "spot-scam.done",
]);

/** Skips the tiny gap between a new screen appearing and its voice starting. */
const SETTLE_MS = 300;

/** True while the one button should glow: the voice is done and she has not tapped. */
export function useGlow(screen: string, isHelpOpen: boolean): boolean {
  const isBusy = useSyncExternalStore(onVoiceChange, isVoiceBusy, () => true);
  const isReady = glowScreens.has(screen) && !isHelpOpen && !isBusy;
  const [glowingOn, setGlowingOn] = useState<string | null>(null);

  useEffect(() => {
    if (!isReady) return;
    const timer = setTimeout(() => setGlowingOn(screen), SETTLE_MS);
    return () => {
      clearTimeout(timer);
      setGlowingOn(null);
    };
  }, [isReady, screen]);

  return isReady && glowingOn === screen;
}
