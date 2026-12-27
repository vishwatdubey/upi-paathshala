/** Every number that tunes the help button, in one place. */

/**
 * When to trust the picked question. Scores run from 0 to 1.
 * Below either one, the learner hears "not understood" instead of a guess.
 * First guesses: tune them with real questions.
 */
export const cutoffs = {
  /** The best question must score at least this much. */
  minTop: 0.5,
  /** And beat the second best by at least this much. */
  minLead: 0.2,
  /** "I made a mistake" is not trusted if "I lost real money" scores this much. */
  lostMoneyDoubt: 0.05,
};

export const recording = {
  maxMs: 15_000,
  /** Stop once the learner has been quiet this long after speaking. */
  stopAfterQuietMs: 2_000,
  /** Give up if they have not spoken at all by now. */
  giveUpMs: 7_000,
};

/** A quiet learner is reminded about the help button after this long. */
export const nudgeAfterMs = 10_000;
/** How long that reminder stays on screen, at least. */
export const nudgeShownMs = 5_000;

/** A slower reply than this counts as "help is not available now". */
export const replyTimeoutMs = 10_000;

/** 15 seconds of speech is usually under 250 KB. */
export const maxAudioBytes = 500_000;

/**
 * How many questions help will answer. Many phones can share one address in
 * India, so the visitor limit is not very strict. On Vercel, change them with
 * HELP_LIMIT_PER_VISITOR and HELP_LIMIT_PER_DAY, then redeploy.
 */
export const helpLimits = {
  perVisitor: 20,
  visitorWindowMs: 10 * 60_000,
  /** Everyone together, from midnight to midnight in India. */
  perDay: 100,
};

/** If the online counter is slower than this, help is off for that question. */
export const counterTimeoutMs = 3_000;
