import { languages } from "./all";
import { isLanguageCode, type LanguageCode, languageCodes } from "./codes";

/** Learners get the languages that are ready or beta. Drafts are for `npm run dev`. */
export function isShown(code: unknown): code is LanguageCode {
  return (
    isLanguageCode(code) &&
    (languages[code].status !== "draft" || process.env.NODE_ENV === "development")
  );
}

/** One line in the language list. */
export type LanguageChoice = {
  code: LanguageCode;
  name: string;
  htmlLang: string;
  /** Written beside the name. The live site never has a draft. */
  label?: "Beta" | "Draft";
};

const labels = { draft: "Draft", beta: "Beta", ready: undefined } as const;

export function shownLanguages(): LanguageChoice[] {
  return languageCodes.filter(isShown).map((code) => {
    const { name, htmlLang, status } = languages[code];
    return { code, name, htmlLang, label: labels[status] };
  });
}
