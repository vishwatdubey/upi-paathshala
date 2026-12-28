import type { LanguageCode } from "./codes";
import { hi } from "./hi";
import type { Language } from "./types";

/** For the server and scripts. The browser is sent only the language in use. */
export const languages: Record<LanguageCode, Language> = { hi };
