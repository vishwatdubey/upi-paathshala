import type { ReactNode } from "react";
import { useText } from "@/languages/LanguageProvider";
import { written, type WrittenLine } from "@/languages/text";
import type { GuidanceId } from "@/lessons/guidance";
import type { Help } from "@/lessons/useHelp";
import type { Stop } from "@/lessons/useLesson";
import { quietButton } from "./buttonStyles";
import { HelpButton } from "./HelpButton";
import { BackIcon, ListenIcon, StopIcon } from "./icons";
import { StopQuestion } from "./StopQuestion";
import { TeacherLarge, TeacherSmall } from "./Teacher";

/** On screens with a number pad, a line longer than this is written a little smaller. */
const LONG_LINE = 60;
/** There, an answer longer than this also gets the teacher's place. */
const VERY_LONG_LINE = 95;

/** Shared by every lesson and test screen, so the top buttons never move. */
export function LessonFrame({
  guidanceId,
  isMistake,
  help,
  stop,
  onStop = stop?.onAsk,
  onBack,
  onListenAgain,
  layout = "small",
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
  /**
   * The teacher is large where there is only her to listen to, and small beside
   * the practice. "pad" is for number pads, which leave the least room, and
   * "festive" is a large teacher under a garland.
   */
  layout?: "small" | "large" | "festive" | "pad";
  children: ReactNode;
}) {
  const { buttons, lines, micSteps, screen } = useText();
  const isAsking = stop?.isAsking ?? false;
  const lineId = isAsking ? "test.stop" : (help?.line ?? guidanceId);
  const isLarge = isAsking || layout === "large" || layout === "festive";
  const isPad = !isAsking && layout === "pad";
  const lineLength = lineId ? written(lines[lineId]).length : 0;
  // The steps for turning the mic on are long, so they get the whole width.
  const isWide =
    !isLarge &&
    Boolean(help?.micSteps || (isPad && help?.line && lineLength > VERY_LONG_LINE));
  const textSize = !isPad
    ? "text-[1.375rem] leading-snug"
    : help?.micSteps
      ? "text-lg leading-[1.2]"
      : lineLength > LONG_LINE
        ? "text-xl leading-tight"
        : "text-[1.375rem] leading-snug";
  const look = help?.line
    ? "border-brand bg-brand-soft"
    : (isMistake && !isAsking) || help?.phase === "listening"
      ? "border-practice bg-practice-soft"
      : "border-line bg-white";
  const pointer = isWide ? "" : isLarge ? "bubble bubble-down" : "bubble";

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-2 px-4 pt-1 pb-3">
      <div className="flex items-center gap-1">
        <button type="button" onClick={onBack} className={`${quietButton} -ml-2`}>
          <BackIcon />
          {buttons.back}
        </button>
        <button type="button" onClick={onListenAgain} className={quietButton}>
          <ListenIcon />
          {buttons.listenAgain}
        </button>
        {onStop && !isAsking && (
          <button type="button" onClick={onStop} className={quietButton}>
            <StopIcon />
            {buttons.stopHere}
          </button>
        )}
        {help && (
          <div className="ml-auto grid min-w-26">
            <HelpButton help={help} />
          </div>
        )}
      </div>

      {(lineId || help) && (
        <div className="flex gap-3">
          {!isLarge && !isWide && <TeacherSmall />}
          <div
            aria-live="polite"
            className={`relative flex min-h-20 flex-1 items-center rounded-2xl border-2 px-3 py-1 shadow-card ${pointer} ${look}`}
          >
            {help?.phase === "listening" ? (
              <div className="w-full text-center font-extrabold">
                <p className="text-xl leading-tight">
                  <span
                    aria-hidden="true"
                    className="mr-2 inline-block size-4 animate-pulse rounded-full bg-red-700 motion-reduce:animate-none"
                  />
                  {screen.listening}
                </p>
                <p className="text-2xl leading-tight">{screen.doNotSayPin}</p>
              </div>
            ) : help?.phase === "thinking" ? (
              <p className="w-full text-center text-2xl font-extrabold">
                {screen.thinking}
              </p>
            ) : (
              <div className={`w-full font-semibold ${textSize}`}>
                {lineId && <Line id={lineId} line={lines[lineId]} isHidden={isPad && Boolean(help?.micSteps)} />}
                {help?.micSteps && (
                  <ol className={`list-decimal pl-7 ${isPad ? "" : "text-xl leading-tight"}`}>
                    {micSteps[help.micSteps].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {isLarge && <TeacherLarge isFestive={!isAsking && layout === "festive"} />}

      <div className={`flex flex-col gap-3 ${isLarge ? "" : "flex-1"}`}>
        {stop && isAsking ? <StopQuestion onStay={onBack} onStop={stop.onConfirm} /> : children}
      </div>
    </main>
  );
}

/** The voice and screen readers always give the full line, even where less is written. */
function Line({
  id,
  line,
  isHidden,
}: {
  id: GuidanceId;
  line: WrittenLine;
  isHidden: boolean;
}) {
  // Above a number pad there is room only for the steps, which begin with the mic too.
  const visible = isHidden ? "" : written(line);
  if (visible === line.full) return <p data-guidance-id={id}>{visible}</p>;
  return (
    <p data-guidance-id={id}>
      <span className="sr-only">{line.full}</span>
      <span aria-hidden="true">{visible}</span>
    </p>
  );
}
