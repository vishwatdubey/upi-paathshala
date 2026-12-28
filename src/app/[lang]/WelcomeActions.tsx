"use client";

import { type ReactNode, useState } from "react";
import { appButton, mainButton } from "@/components/buttonStyles";
import { ResetPanel } from "@/components/HelperTable";
import { LanguageButton, LanguageList, StartOverQuestion } from "@/components/LanguageMenu";
import { StartLink } from "@/components/StartLink";
import { openInLanguage } from "@/languages/choice";
import { useLanguage } from "@/languages/LanguageProvider";
import type { LanguageChoice } from "@/languages/shown";
import { isPartway, resetProgress, useProgress } from "@/lessons/progress";

const lessonButton = `${appButton} flex items-center justify-center px-2 text-center text-lg leading-tight font-semibold`;

/** One large button for the whole path; everything else is clearly smaller. */
export function WelcomeActions({ children }: { children: ReactNode }) {
  const { code, text, choices } = useLanguage();
  const { buttons } = text;
  const progress = useProgress();
  const [view, setView] = useState<"home" | "reset" | "languages" | LanguageChoice>("home");
  const next = progress?.next ?? "before";
  const goHome = () => setView("home");

  if (view === "reset" && progress) {
    return (
      <ResetPanel
        before={progress.before}
        after={progress.after}
        onKeep={goHome}
        onDelete={() => {
          resetProgress();
          goHome();
        }}
      />
    );
  }

  if (view === "languages") {
    return (
      <LanguageList
        onBack={goHome}
        onChoose={(choice) => {
          if (choice.code === code) goHome();
          else if (progress && isPartway(progress)) setView(choice);
          else openInLanguage(choice.code);
        }}
      />
    );
  }

  if (typeof view === "object") {
    return (
      <StartOverQuestion
        to={view.name}
        from={choices.find((choice) => choice.code === code)?.name}
        onKeep={goHome}
        onStartOver={() => {
          resetProgress();
          openInLanguage(view.code);
        }}
      />
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-2 px-4 pt-2 pb-3">
      <LanguageButton onOpen={() => setView("languages")} />
      {children}

      <div className="mt-1 grid grid-cols-2 gap-3">
        <StartLink to="send-money" className={lessonButton}>
          {buttons.learnSendMoney}
        </StartLink>
        <StartLink to="spot-scam" className={lessonButton}>
          {buttons.learnSpotScam}
        </StartLink>
      </div>

      {next !== "before" && (
        <button
          type="button"
          className="min-h-14 text-lg font-semibold text-brand-dark underline underline-offset-4"
          onClick={() => setView("reset")}
        >
          {buttons.newPerson}
        </button>
      )}

      {/* Last, so it is at the bottom like the main button on every other screen. */}
      <StartLink to={next} className={`${mainButton} min-h-18 text-3xl`}>
        {next === "before" ? buttons.start : next === "results" ? buttons.seeResults : buttons.carryOn}
      </StartLink>
    </main>
  );
}
