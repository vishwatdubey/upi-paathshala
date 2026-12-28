import type { LanguageCode } from "./codes";
import { en } from "./en";
import { gu } from "./gu";
import { hi } from "./hi";
import { hinglish } from "./hinglish";
import { mr } from "./mr";
import type { Language } from "./types";

/** For the server and scripts. The browser is sent only the language in use. */
export const languages: Record<LanguageCode, Language> = { hi, en, hinglish, gu, mr };
