import type { ReactNode } from "react";
import { guidance, type GuidanceId } from "@/lessons/guidance";
import { writtenMicSteps } from "@/lessons/micHelp";
import type { Help } from "@/lessons/useHelp";
import type { Stop } from "@/lessons/useLesson";
import { plainButton } from "./buttonStyles";
import { HelpButton } from "./HelpButton";
import { StopQuestion } from "./StopQuestion";

/** Shared by every lesson screen, so the top buttons and guidance never move. */
export function LessonFrame({
  guidanceId,
  isMistake,
  help,
  stop,
  onStop = stop?.onAsk,
  onBack,
  onListenAgain,
  children,
}: {
  /** Null when the screen stands on its own, with nothing written above it. */
  guidanceId: GuidanceId | null;
  isMistake: boolean;
  /** Null when help is off. */
  help: Help | null;
  /** Asks before going home, in place of the screen. For lessons and a test's first slide. */
  stop?: Stop;
  /** During a test, asking is one of its own screens, and the result is saved. */
  onStop?: () => void;
  onBack: () => void;
  onListenAgain: () => void;
  children: ReactNode;
}) {
  const isAsking = stop?.isAsking ?? false;
  const lineId = isAsking ? "test.stop" : (help?.line ?? guidanceId);
  const look = help?.line
    ? "border-brand bg-brand/10"
    : (isMistake && !isAsking) || help?.phase === "listening"
      ? "border-practice bg-practice/30"
      : "border-brand/20 bg-white";

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-2 px-4 py-2">
      {/* With all four buttons, the middle two wrap onto two lines to fit a small phone. */}
      <div
        className={`grid gap-2 ${
          help && onStop ? "grid-cols-[auto_1.2fr_1fr_6rem]" : "grid-cols-[auto_1fr_1fr]"
        }`}
      >
        <button
          type="button"
          onClick={onBack}
          className={`${plainButton} px-2 text-xl`}
        >
          <span aria-hidden="true">← </span>पीछे
        </button>
        <button
          type="button"
          onClick={onListenAgain}
          className={`${plainButton} text-xl leading-[1.2]`}
        >
          फिर से सुनें
        </button>
        {onStop && !isAsking && (
          <button
            type="button"
            onClick={onStop}
            className={`${plainButton} text-xl leading-[1.2]`}
          >
            यहीं रुकें
          </button>
        )}
        {help && <HelpButton help={help} />}
      </div>

      {(lineId || help) && <div
        aria-live="polite"
        className={`flex min-h-32 items-center rounded-2xl border-2 px-3 py-0.5 ${look}`}
      >
        {help?.phase === "listening" ? (
          <div className="w-full text-center font-extrabold">
            <p className="text-xl">
              <span
                aria-hidden="true"
                className="mr-2 inline-block size-4 animate-pulse rounded-full bg-red-700"
              />
              सुन रही हूँ, बोलिए
            </p>
            <p className="text-3xl leading-tight">अपना असली पिन मत बोलिए।</p>
          </div>
        ) : help?.phase === "thinking" ? (
          <p className="w-full text-center text-2xl font-extrabold">
            सोच रही हूँ, ज़रा रुकिए…
          </p>
        ) : (
          <div className="text-[1.375rem] leading-snug font-semibold">
            {lineId && <p data-guidance-id={lineId}>{guidance[lineId]}</p>}
            {help?.micSteps && (
              <ol className="mt-1 list-decimal pl-7 text-xl leading-tight">
                {writtenMicSteps[help.micSteps].map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            )}
          </div>
        )}
      </div>}

      <div className="flex flex-1 flex-col gap-2">
        {stop && isAsking ? <StopQuestion onStay={onBack} onStop={stop.onConfirm} /> : children}
      </div>
    </main>
  );
}
