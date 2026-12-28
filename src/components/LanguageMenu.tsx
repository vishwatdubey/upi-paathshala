"use client";

import type { ReactNode } from "react";
import { openInLanguage } from "@/languages/choice";
import { useLanguage, useText } from "@/languages/LanguageProvider";
import type { LanguageChoice } from "@/languages/shown";
import { fill } from "@/languages/text";
import { isPartway, resetProgress, useProgress } from "@/lessons/progress";
import { useDoubleTap } from "@/lessons/useDoubleTap";
import { mainButton, plainButton, quietButton } from "./buttonStyles";
import { BackIcon, GlobeIcon, TickIcon } from "./icons";

/** On the home screen. Left out while there is only one language to choose. */
export function LanguageButton({ onOpen }: { onOpen: () => void }) {
  const { text, choices } = useLanguage();
  if (choices.length < 2) return null;
  return (
    <button
      type="button"
      className={`${plainButton} flex items-center gap-2 self-end px-4 text-xl`}
      onClick={onOpen}
    >
      <GlobeIcon />
      {text.buttons.language}
    </button>
  );
}

/** Every language in its own script, so she can find hers whatever is showing now. */
export function LanguageList({
  onChoose,
  onBack,
}: {
  onChoose: (language: LanguageChoice) => void;
  onBack: () => void;
}) {
  const { code, text, choices } = useLanguage();
  const isDoubleTap = useDoubleTap("languages");
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-3 px-4 pt-1 pb-3">
      <button type="button" className={`${quietButton} -ml-2 self-start`} onClick={onBack}>
        <BackIcon />
        {text.buttons.back}
      </button>
      <h1 className="text-[1.75rem] leading-tight font-extrabold text-brand">
        {text.screen.chooseLanguage}
      </h1>
      <ul className={`grid gap-3 ${choices.length > 5 ? "grid-cols-2" : ""}`}>
        {choices.map((choice) => (
          <li key={choice.code} className="grid">
            <button
              type="button"
              lang={choice.htmlLang}
              aria-current={choice.code === code}
              className={`${plainButton} flex min-h-18 items-center justify-between gap-2 px-4 text-2xl`}
              onClick={() => {
                if (!isDoubleTap()) onChoose(choice);
              }}
            >
              <span className="flex flex-wrap items-center gap-x-3 text-left">
                {choice.name}
                {choice.label && (
                  <span
                    lang="en"
                    className="rounded-full border-2 border-current px-2.5 text-base leading-snug font-semibold"
                  >
                    {choice.label}
                  </span>
                )}
              </span>
              {choice.code === code && <TickIcon />}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

/** Asked before changing language between the two tests, because both must be in the same one. */
export function StartOverQuestion({
  to,
  from,
  onStartOver,
  onKeep,
}: {
  to: string;
  /** Undefined if the old language can no longer be chosen. */
  from: string | undefined;
  onStartOver: () => void;
  onKeep: () => void;
}) {
  const { screen } = useText();
  const isDoubleTap = useDoubleTap("start-over");
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-3 px-4 pt-3 pb-3">
      <h1 className="text-[1.75rem] leading-tight font-extrabold text-brand">
        {fill(screen.startOverQuestion, { language: to })}
      </h1>
      <p className="rounded-2xl border-2 border-practice bg-practice-soft px-4 py-2 text-[1.375rem] leading-snug font-semibold">
        {screen.startOverWhy}
      </p>
      <button
        type="button"
        className={`${plainButton} mt-auto min-h-16 px-3 text-xl`}
        onClick={() => {
          if (!isDoubleTap()) onStartOver();
        }}
      >
        {fill(screen.startOver, { language: to })}
      </button>
      {from && (
        <button
          type="button"
          className={mainButton}
          onClick={() => {
            if (!isDoubleTap()) onKeep();
          }}
        >
          {fill(screen.keepLanguage, { language: from })}
        </button>
      )}
    </main>
  );
}

/**
 * A link such as /?lang=en can change the language between the two tests. Then
 * nothing else opens until she has chosen which one to go on with.
 */
export function LanguageGate({ children }: { children: ReactNode }) {
  const { code, choices } = useLanguage();
  const progress = useProgress();
  if (!progress?.language || !isPartway(progress) || progress.language === code) return children;

  const nameOf = (wanted: string) => choices.find((choice) => choice.code === wanted)?.name;
  const old = progress.language;
  return (
    <StartOverQuestion
      to={nameOf(code) ?? ""}
      from={nameOf(old)}
      onStartOver={resetProgress}
      onKeep={() => openInLanguage(old)}
    />
  );
}
