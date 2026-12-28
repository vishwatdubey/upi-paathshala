"use client";

import { useEffect, useMemo, useState } from "react";
import { appButton, mainButton, quietButton } from "@/components/buttonStyles";
import { Garland } from "@/components/drawings";
import { HelperTable, ResetPanel } from "@/components/HelperTable";
import { ListenIcon, TickIcon } from "@/components/icons";
import { TeacherLarge, TeacherSmall } from "@/components/Teacher";
import { useText } from "@/languages/LanguageProvider";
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
  const { buttons, lines, screen } = useText();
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
  /** Only for something she really did better, or right both times, and never after giving the scam a PIN. */
  const isFestive =
    after.avoidedScam !== false &&
    (result.improved.length > 0 || result.noChange === "results.perfect");

  /** With no first test to compare, there is only the greeting and the reminder. */
  const isAlone = good.length === 0;

  return (
    // While the helper's part is open, it takes the place of her own results.
    <main className="group mx-auto flex w-full max-w-md flex-1 flex-col gap-2 px-4 pt-1 pb-3">
      <button
        type="button"
        className={`${quietButton} -ml-2 self-start`}
        onClick={() => replayLine(spoken[0], ...spoken.slice(1))}
      >
        <ListenIcon />
        {buttons.listenAgain}
      </button>

      <div className="flex gap-3 group-has-[details[open]]:hidden">
        {!isAlone && <TeacherSmall />}
        <h1
          className={`bubble ${isAlone ? "bubble-down" : ""} relative flex min-h-20 flex-1 items-center rounded-2xl border-2 border-line bg-white px-3 py-1 text-2xl leading-tight font-extrabold text-brand shadow-card`}
        >
          {lines[spoken[0]].full}
        </h1>
      </div>

      <div className="flex flex-1 flex-col gap-2 group-has-[details[open]]:hidden">
        {isAlone && <TeacherLarge isFestive={false} />}

        {good.length > 0 && (
          <section
            className={`flex flex-2 flex-col overflow-hidden rounded-3xl border-2 shadow-card ${
              isFestive ? "border-practice bg-practice-soft" : "border-line bg-white"
            }`}
          >
            {isFestive && <Garland />}
            <ul
              className={`flex flex-1 flex-col justify-evenly gap-1 px-2.5 pt-1 pb-2 leading-tight font-bold ${
                // Three is the most there can be, and must still fit a small phone.
                good.length > 2 ? "text-xl tall:text-2xl" : "text-[1.375rem] tall:text-[1.75rem]"
              }`}
            >
              {good.map((id) => (
                <li key={id} data-guidance-id={id} className="flex items-center gap-2">
                  {result.improved.length > 0 && <TickIcon />}
                  {lines[id].full}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ul
          className={`flex flex-col justify-evenly gap-1.5 rounded-3xl ${isAlone ? "" : "flex-1"} bg-brand-soft px-3 py-2 text-xl leading-tight font-semibold tall:text-2xl`}
        >
          {result.watchFor.map((id) => (
            <li key={id} data-guidance-id={id}>{lines[id].full}</li>
          ))}
        </ul>
      </div>

      <details className="rounded-2xl border-2 border-line bg-white px-3 text-lg open:flex-1">
        <summary className="flex min-h-13 cursor-pointer items-center justify-between font-semibold">
          {screen.forHelper}
          <span aria-hidden="true">▾</span>
        </summary>
        <div className="flex flex-col gap-3 pb-3">
          <HelperTable before={before} after={after} />
          <button
            type="button"
            className={`${appButton} px-3 text-lg`}
            onClick={() => {
              stopVoice();
              setIsResetting(true);
            }}
          >
            {buttons.newPerson}
          </button>
        </div>
      </details>

      <button
        type="button"
        className={mainButton}
        data-glow={isGlowing}
        onClick={() => {
          stopVoice();
          onHome();
        }}
      >
        {buttons.home}
      </button>
    </main>
  );
}
