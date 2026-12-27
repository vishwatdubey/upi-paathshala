"use client";

import { useEffect, useMemo, useState } from "react";
import { mainButton, plainButton } from "@/components/buttonStyles";
import { HelperTable, ResetPanel } from "@/components/HelperTable";
import { guidance } from "@/lessons/guidance";
import type { TestResult } from "@/lessons/progress";
import { compare, spokenLines } from "@/lessons/results";
import { useGlow } from "@/lessons/useGlow";
import { playLine, replayLine, stopVoice } from "@/lessons/voice";

export function ResultsView({
  before,
  after,
  onHome,
  onDelete,
}: {
  before: TestResult | null;
  after: TestResult;
  onHome: () => void;
  onDelete: () => void;
}) {
  const [isResetting, setIsResetting] = useState(false);
  const isGlowing = useGlow("results", isResetting);
  const { result, spoken } = useMemo(() => {
    const result = compare(before, after);
    return { result, spoken: spokenLines(result) };
  }, [before, after]);

  useEffect(() => {
    playLine(spoken[0], ...spoken.slice(1));
    return stopVoice;
  }, [spoken]);

  if (isResetting) {
    return (
      <ResetPanel
        before={before}
        after={after}
        onDelete={onDelete}
        onKeep={() => setIsResetting(false)}
      />
    );
  }

  const good = result.noChange ? [result.noChange] : result.improved;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-2 px-4 py-2">
      <button
        type="button"
        className={`${plainButton} text-xl`}
        onClick={() => replayLine(spoken[0], ...spoken.slice(1))}
      >
        फिर से सुनें
      </button>

      <h1 className="text-center text-2xl leading-tight font-extrabold text-brand">
        {guidance[spoken[0]]}
      </h1>

      {good.length > 0 && (
        <ul className="flex flex-col gap-2 rounded-2xl bg-brand/10 px-3 py-2 text-[1.375rem] leading-tight font-bold">
          {good.map((id) => (
            <li key={id} data-guidance-id={id} className="flex gap-2">
              {result.improved.length > 0 && (
                <span aria-hidden="true" className="text-brand">✓</span>
              )}
              {guidance[id]}
            </li>
          ))}
        </ul>
      )}

      <ul className="flex flex-col gap-2 rounded-2xl border-2 border-practice bg-white px-3 py-2 text-xl leading-snug font-semibold">
        {result.watchFor.map((id) => (
          <li key={id} data-guidance-id={id}>{guidance[id]}</li>
        ))}
      </ul>

      <button
        type="button"
        className={mainButton}
        data-glow={isGlowing}
        onClick={() => {
          stopVoice();
          onHome();
        }}
      >
        घर जाएँ
      </button>

      <details className="rounded-2xl border border-brand/30 px-3 text-lg">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between font-semibold">
          सहायक के लिए
          <span aria-hidden="true">▾</span>
        </summary>
        <div className="flex flex-col gap-3 pb-3">
          <HelperTable before={before} after={after} />
          <button
            type="button"
            className="min-h-12 rounded-xl border border-brand px-3 text-lg font-semibold text-brand-dark"
            onClick={() => {
              stopVoice();
              setIsResetting(true);
            }}
          >
            नए व्यक्ति के लिए शुरू करें
          </button>
        </div>
      </details>
    </main>
  );
}
