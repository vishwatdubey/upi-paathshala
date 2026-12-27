"use client";

import { type ReactNode, useState } from "react";
import { mainButton, plainButton } from "@/components/buttonStyles";
import { ResetPanel } from "@/components/HelperTable";
import { StartLink } from "@/components/StartLink";
import { resetProgress, useProgress } from "@/lessons/progress";

const lessonButton = `${plainButton} flex items-center justify-center border px-2 text-center text-lg leading-tight font-semibold`;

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
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-6">
      {children}

      <StartLink to={next} className={`${mainButton} min-h-20 text-3xl`}>
        {next === "before" ? "शुरू करें" : next === "results" ? "नतीजा देखें" : "जारी रखें"}
      </StartLink>

      <div className="mt-6 grid grid-cols-2 gap-3">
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
          className="mt-3 min-h-12 text-lg text-brand-dark underline underline-offset-4"
          onClick={() => setIsResetting(true)}
        >
          नए व्यक्ति के लिए शुरू करें
        </button>
      )}
    </main>
  );
}
