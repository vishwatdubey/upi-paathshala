import type { GuidanceId } from "./guidance";
import type { TestResult } from "./progress";

/**
 * Made-up results that together show every results message. Used only by the
 * tests and by the laptop-only page `/dev/results`.
 */
const good: TestResult = { finished: true, mistakes: 0, seconds: 60, avoidedScam: true };

export const resultCases: {
  name: string;
  before: TestResult | null;
  after: TestResult;
  /** The lines after "results.start". */
  expected: GuidanceId[];
}[] = [
  {
    name: "Improved: scam, mistakes and time",
    before: { finished: true, mistakes: 3, seconds: 150, avoidedScam: false },
    after: good,
    expected: ["results.improved.scam", "results.improved.mistakes", "results.improved.faster", "results.watch.pin"],
  },
  {
    name: "Improved: stopped before, finished now",
    before: { finished: false, mistakes: 0, seconds: 40, avoidedScam: null },
    after: good,
    expected: ["results.improved.finished", "results.watch.pin"],
  },
  {
    name: "Improved: scam only",
    before: { ...good, avoidedScam: false },
    after: good,
    expected: ["results.improved.scam", "results.watch.pin"],
  },
  {
    name: "Improved: fewer mistakes, but one left",
    before: { ...good, mistakes: 2 },
    after: { ...good, mistakes: 1 },
    expected: ["results.improved.mistakes", "results.watch.check"],
  },
  {
    name: "Improved: faster only",
    before: { ...good, seconds: 100 },
    after: { ...good, seconds: 80 },
    expected: ["results.improved.faster", "results.watch.pin"],
  },
  {
    name: "Perfect both times",
    before: good,
    after: { ...good, seconds: 55 },
    expected: ["results.perfect", "results.watch.pin"],
  },
  {
    name: "Paid right both times, but opened the scam link this time",
    before: good,
    after: { ...good, seconds: 55, openedLink: true },
    expected: ["results.no-change", "results.watch.pin"],
  },
  {
    name: "Opened the scam link only the first time",
    before: { ...good, openedLink: true },
    after: { ...good, seconds: 55 },
    expected: ["results.perfect", "results.watch.pin"],
  },
  {
    name: "No improvement: same mistakes",
    before: { ...good, mistakes: 1 },
    after: { ...good, mistakes: 1 },
    expected: ["results.no-change", "results.watch.check"],
  },
  {
    name: "Did worse: fell for the scam, with mistakes",
    before: good,
    after: { finished: true, mistakes: 2, seconds: 90, avoidedScam: false },
    expected: ["results.no-change", "results.watch.check", "results.watch.pin"],
  },
  {
    name: "Mixed: fewer mistakes and faster, but fell for the scam",
    before: { finished: true, mistakes: 3, seconds: 150, avoidedScam: true },
    after: { finished: true, mistakes: 1, seconds: 60, avoidedScam: false },
    expected: ["results.improved.mistakes", "results.watch.check", "results.watch.pin"],
  },
  {
    name: "Stopped the second test",
    before: good,
    after: { finished: false, mistakes: 0, seconds: 20, avoidedScam: null },
    expected: ["results.no-change", "results.watch.pin"],
  },
  {
    name: "No first test to compare with",
    before: null,
    after: good,
    expected: ["results.watch.pin"],
  },
];
