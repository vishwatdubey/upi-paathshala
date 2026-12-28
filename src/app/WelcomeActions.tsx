"use client";

import { type ReactNode, useState } from "react";
import { appButton, mainButton } from "@/components/buttonStyles";
import { ResetPanel } from "@/components/HelperTable";
import { StartLink } from "@/components/StartLink";
import { resetProgress, useProgress } from "@/lessons/progress";

const lessonButton = `${appButton} flex items-center justify-center px-2 text-center text-lg leading-tight font-semibold`;

/** One large button for the whole path; everything else is clearly smaller. */
export function WelcomeActions({ children }: { children: ReactNode }) {
  const progress = useProgress();
  const [isResetting, setIsResetting] = useState(false);
  const next = progress?.next ?? "before";

  if (isResetting && progress) {
    return (
      <ResetPanel
        before={progress.before}
        after={progress.after}
        onKeep={() => setIsResetting(false)}
        onDelete={() => {
          resetProgress();
          setIsResetting(false);
        }}
      />
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-2 px-4 pt-2 pb-3">
      {children}

      <div className="mt-1 grid grid-cols-2 gap-3">
        <StartLink to="send-money" className={lessonButton}>
          पैसे भेजना सीखें
        </StartLink>
        <StartLink to="spot-scam" className={lessonButton}>
          धोखे से बचना सीखें
        </StartLink>
      </div>

      {next !== "before" && (
        <button
          type="button"
          className="min-h-14 text-lg font-semibold text-brand-dark underline underline-offset-4"
          onClick={() => setIsResetting(true)}
        >
          नए व्यक्ति के लिए शुरू करें
        </button>
      )}

      {/* Last, so it is at the bottom like the main button on every other screen. */}
      <StartLink to={next} className={`${mainButton} min-h-18 text-3xl`}>
        {next === "before" ? "शुरू करें" : next === "results" ? "नतीजा देखें" : "जारी रखें"}
      </StartLink>
    </main>
  );
}
