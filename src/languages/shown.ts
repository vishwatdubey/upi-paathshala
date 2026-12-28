import { languages } from "./all";
import { isLanguageCode, type LanguageCode, languageCodes } from "./codes";

/** Learners get only languages a fluent speaker has approved. Drafts are for `npm run dev`. */
export function isShown(code: unknown): code is LanguageCode {
  return (
    isLanguageCode(code) &&
    (languages[code].status === "ready" || process.env.NODE_ENV === "development")
  );
}

/** One line in the language list. */
export type LanguageChoice = {
  code: LanguageCode;
  name: string;
  htmlLang: string;
  isDraft: boolean;
};

export function shownLanguages(): LanguageChoice[] {
  return languageCodes.filter(isShown).map((code) => {
    const { name, htmlLang, status } = languages[code];
    return { code, name, htmlLang, isDraft: status === "draft" };
  });
}
