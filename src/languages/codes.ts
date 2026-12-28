/**
 * Every language we have a file for, in the order the learner sees them.
 * Small on purpose: this is all the browser knows about the other languages.
 */
export const languageCodes = ["hi", "en", "hinglish", "gu", "mr"] as const;

export type LanguageCode = (typeof languageCodes)[number];

export const defaultLanguage: LanguageCode = "hi";

export function isLanguageCode(code: unknown): code is LanguageCode {
  return (languageCodes as readonly unknown[]).includes(code);
}
