import type { LanguageCode } from "./codes";
import { en } from "./en";
import { hi } from "./hi";
import { hinglish } from "./hinglish";
import type { Language } from "./types";

/** For the server and scripts. The browser is sent only the language in use. */
export const languages: Record<LanguageCode, Language> = { hi, en, hinglish };
