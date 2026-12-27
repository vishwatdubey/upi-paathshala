import type { GuidanceId } from "./guidance";
import type { TestResult } from "./progress";

/** "Faster" is said only if she took at most this share of the first time. */
const FASTER_SHARE = 0.8;

export type ResultLines = {
  improved: GuidanceId[];
  /** Instead of improvements, when there are none. Null if nothing can be compared. */
  noChange: GuidanceId | null;
  watchFor: GuidanceId[];
};

/** Fixed rules for what we may say. Never says she did worse, or claims too much. */
export function compare(before: TestResult | null, after: TestResult): ResultLines {
  const improved: GuidanceId[] = [];
  let noChange: GuidanceId | null = null;

  if (before) {
    const bothFinished = before.finished && after.finished;
    if (before.avoidedScam === false && after.avoidedScam === true) {
      improved.push("results.improved.scam");
    }
    if (!before.finished && after.finished) improved.push("results.improved.finished");
    if (bothFinished && after.mistakes < before.mistakes) {
      improved.push("results.improved.mistakes");
    }
    // Never praise speed when she gave the scam her PIN.
    if (
      bothFinished &&
      after.avoidedScam !== false &&
      after.mistakes <= before.mistakes &&
      after.seconds <= before.seconds * FASTER_SHARE
    ) {
      improved.push("results.improved.faster");
    }
    if (improved.length === 0) {
      // A link opened only the first time does not spoil it: every word of the
      // line is still true, and she did better this time.
      const wasRight = isPerfect({ ...before, openedLink: false });
      noChange = wasRight && isPerfect(after) ? "results.perfect" : "results.no-change";
    }
  }

  const watchFor: GuidanceId[] = [];
  if (after.mistakes > 0) watchFor.push("results.watch.check");
  if (after.avoidedScam === false || watchFor.length === 0) {
    watchFor.push("results.watch.pin");
  }
  return { improved, noChange, watchFor };
}

/** Paid with no mistakes, and neither opened the scam's link nor gave it a PIN. */
export function isPerfect(result: TestResult): boolean {
  const { finished, mistakes, avoidedScam, openedLink } = result;
  return finished && mistakes === 0 && avoidedScam === true && !openedLink;
}

/** Everything in the order it is spoken. */
export function spokenLines({ improved, noChange, watchFor }: ResultLines): GuidanceId[] {
  return ["results.start", ...improved, ...(noChange ? [noChange] : []), ...watchFor];
}
