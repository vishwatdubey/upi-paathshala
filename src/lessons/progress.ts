import { useSyncExternalStore } from "react";
import { defaultLanguage, isLanguageCode, type LanguageCode } from "@/languages/codes";

/**
 * How far she is, and her two results. Kept only in this browser, with no name
 * and nothing she typed or chose. Never sent anywhere.
 */

export type TestResult = {
  /** The practice payment went through, even to a wrong name. */
  finished: boolean;
  mistakes: number;
  seconds: number;
  /** Null if she stopped before deciding. */
  avoidedScam: boolean | null;
  /** She opened the scam's link, even if she then refused. Missing in older saved results. */
  openedLink?: boolean;
};

/** The whole path, in order. */
const parts = ["before", "send-money", "spot-scam", "after", "results"] as const;

export type Part = (typeof parts)[number];

export type Progress = {
  next: Part;
  /** Of the first test, so the second is in the same one. Null before the first. */
  language: LanguageCode | null;
  before: TestResult | null;
  after: TestResult | null;
};

const KEY = "upi-paathshala";
const fresh: Progress = { next: "before", language: null, before: null, after: null };

/** Also keeps things working, until the page is closed, if storage is blocked. */
let current: Progress | undefined;
const listeners = new Set<() => void>();

function isResult(value: unknown): value is TestResult {
  const r = value as TestResult | null;
  return (
    typeof r === "object" &&
    r !== null &&
    typeof r.finished === "boolean" &&
    Number.isFinite(r.mistakes) &&
    Number.isFinite(r.seconds) &&
    (r.avoidedScam === null || typeof r.avoidedScam === "boolean") &&
    (r.openedLink === undefined || typeof r.openedLink === "boolean")
  );
}

/** Anything missing or damaged means a fresh start, never a wrong result. */
export function readProgress(text: string | null): Progress {
  try {
    const saved = JSON.parse(text ?? "null") as Progress | null;
    if (!saved || !parts.includes(saved.next)) return fresh;
    const before = isResult(saved.before) ? saved.before : null;
    const after = isResult(saved.after) ? saved.after : null;
    if (saved.next === "results" && !after) return fresh;
    if (!before) return fresh;
    // Results saved before there was a choice were all in Hindi.
    const language = saved.language ?? defaultLanguage;
    if (!isLanguageCode(language)) return fresh;
    return { next: saved.next, language, before, after };
  } catch {
    return fresh;
  }
}

export function getProgress(): Progress {
  if (!current) {
    try {
      current = readProgress(window.localStorage.getItem(KEY));
    } catch {
      current = fresh;
    }
  }
  return current;
}

function save(progress: Progress) {
  current = progress;
  try {
    if (progress === fresh) window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Storage is full or blocked.
  }
  listeners.forEach((listener) => listener());
}

/** True between the two tests, when changing language would make them unfair to compare. */
export function isPartway({ next }: Progress): boolean {
  return next !== "before" && next !== "results";
}

/**
 * Moves on only if this was the next part, so practising again changes nothing.
 * A part done in another language does not count.
 */
export function finishPart(part: Part, language: LanguageCode, result?: TestResult) {
  const progress = getProgress();
  if (progress.next !== part || part === "results") return;
  if (progress.language && progress.language !== language) return;
  save({
    ...progress,
    language,
    ...(result && { [part]: result }),
    next: parts[parts.indexOf(part) + 1],
  });
}

export function resetProgress() {
  save(fresh);
}

function subscribe(listener: () => void) {
  function onStorage(event: StorageEvent) {
    // Changed in another tab. A null key means everything was cleared.
    if (event.key !== KEY && event.key !== null) return;
    current = undefined;
    listener();
  }
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Null until the page is running in the browser. */
export function useProgress(): Progress | null {
  return useSyncExternalStore(subscribe, getProgress, () => null);
}
