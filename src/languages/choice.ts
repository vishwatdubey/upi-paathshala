import type { LanguageCode } from "./codes";

/** The cookie that remembers the choice on this phone. */
export const LANGUAGE_COOKIE = "lang";

/**
 * Loads the home page again in this language. The server sets the cookie, see
 * `proxy.ts`: phones forget cookies set by a page much sooner.
 */
export function openInLanguage(code: LanguageCode) {
  window.location.replace(`/?lang=${code}`);
}
