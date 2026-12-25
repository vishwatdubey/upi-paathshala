import type { ReactNode } from "react";
import { guidance, type GuidanceId } from "@/lessons/guidance";
import { replayLine } from "@/lessons/voice";
import { plainButton } from "./buttonStyles";

/** Shared by every lesson screen, so the top buttons and guidance never move. */
export function LessonFrame({
  guidanceId,
  isMistake,
  onBack,
  children,
}: {
  guidanceId: GuidanceId;
  isMistake: boolean;
  onBack: () => void;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-2 px-4 py-2">
      {/* The third column is kept free for the help button, a later step. */}
      <div className="grid grid-cols-[auto_1fr_1fr] gap-2">
        <button
          type="button"
          onClick={onBack}
          className={`${plainButton} px-2 text-xl`}
        >
          <span aria-hidden="true">← </span>पीछे
        </button>
        <button
          type="button"
          onClick={() => replayLine(guidanceId)}
          className={`${plainButton} text-xl whitespace-nowrap`}
        >
          फिर से सुनें
        </button>
      </div>

      <div
        aria-live="polite"
        className={`flex min-h-32 items-center rounded-2xl border-2 px-3 py-1 ${
          isMistake ? "border-practice bg-practice/30" : "border-brand/20 bg-white"
        }`}
      >
        <p data-guidance-id={guidanceId} className="text-[1.375rem] leading-snug font-semibold">
          {guidance[guidanceId]}
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-2">{children}</div>
    </main>
  );
}
