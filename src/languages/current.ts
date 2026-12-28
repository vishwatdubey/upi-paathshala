import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { languages } from "./all";
import type { LanguageCode } from "./codes";
import { isShown } from "./shown";
import type { Language } from "./types";

/** The language of the page being made. For server components only. */
export async function currentLanguage(): Promise<Language & { code: LanguageCode }> {
  const code = await lang();
  if (!isShown(code)) notFound();
  return { code, ...languages[code] };
}
