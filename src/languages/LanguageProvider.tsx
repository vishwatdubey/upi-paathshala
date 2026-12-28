"use client";

import { createContext, type ReactNode, useContext, useLayoutEffect } from "react";
import { setVoiceLanguage } from "@/lessons/voice";
import type { LanguageCode } from "./codes";
import type { LanguageChoice } from "./shown";
import type { LanguageText } from "./text";

type PageLanguage = {
  code: LanguageCode;
  text: LanguageText;
  /** Every language she may choose, with this one. */
  choices: readonly LanguageChoice[];
};

const LanguageContext = createContext<PageLanguage | null>(null);

/** Gives every screen its words. The language changes only with a full page load. */
export function LanguageProvider({ children, ...language }: PageLanguage & { children: ReactNode }) {
  const { code } = language;
  useLayoutEffect(() => setVoiceLanguage(code), [code]);
  return <LanguageContext value={language}>{children}</LanguageContext>;
}

export function useLanguage(): PageLanguage {
  const language = useContext(LanguageContext);
  if (!language) throw new Error("LanguageProvider is missing");
  return language;
}

/** Every word on the screen comes from here. */
export function useText(): LanguageText {
  return useLanguage().text;
}
