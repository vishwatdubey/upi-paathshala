import { useText } from "@/languages/LanguageProvider";
import { fill, type LanguageText } from "@/languages/text";
import type { TestResult } from "@/lessons/progress";
import { useDoubleTap } from "@/lessons/useDoubleTap";
import { mainButton, plainButton } from "./buttonStyles";

type Results = { before: TestResult | null; after: TestResult | null };

function rowsFor({ buttons, screen }: LanguageText): {
  label: string;
  show: (result: TestResult) => string;
}[] {
  const { yes, no } = buttons;
  function showTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const rest = fill(screen.seconds, { n: seconds % 60 });
    return minutes > 0 ? `${fill(screen.minutes, { n: minutes })} ${rest}` : rest;
  }
  return [
    { label: screen.finished, show: ({ finished }) => (finished ? yes : no) },
    { label: screen.mistakes, show: ({ mistakes }) => String(mistakes) },
    { label: screen.time, show: ({ seconds }) => showTime(seconds) },
    {
      label: screen.avoidedScam,
      show: ({ avoidedScam }) => (avoidedScam === null ? screen.notKnown : avoidedScam ? yes : no),
    },
  ];
}

/** The plain numbers, for the person helping her. She is never shown these first. */
export function HelperTable({ before, after }: Results) {
  const text = useText();
  return (
    <table className="w-full border-collapse bg-white text-left text-lg leading-tight tall:text-xl tall:leading-tight tall:[&_:is(td,th)]:py-4.5">
      <thead>
        <tr>
          <td className="border-2 border-line px-2 py-2" />
          <th scope="col" className="border-2 border-line px-2 py-2">{text.screen.before}</th>
          <th scope="col" className="border-2 border-line px-2 py-2">{text.screen.after}</th>
        </tr>
      </thead>
      <tbody>
        {rowsFor(text).map(({ label, show }) => (
          <tr key={label}>
            <th scope="row" className="border-2 border-line px-2 py-2">{label}</th>
            <td className="border-2 border-line px-2 py-2">{before ? show(before) : "–"}</td>
            <td className="border-2 border-line px-2 py-2">{after ? show(after) : "–"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Asked before anything is deleted. Written only: this is for the helper. */
export function ResetPanel({
  onDelete,
  onKeep,
  ...results
}: Results & { onDelete: () => void; onKeep: () => void }) {
  const { buttons, screen } = useText();
  const isDoubleTap = useDoubleTap("reset");
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-3 px-4 pt-3 pb-3">
      <h1 className="text-[1.75rem] leading-tight font-extrabold text-brand">{screen.resetQuestion}</h1>
      <p className="rounded-2xl border-2 border-practice bg-practice-soft px-4 py-2 text-xl leading-snug font-semibold">
        {screen.resetWarning}
      </p>
      <HelperTable {...results} />
      <button
        type="button"
        className={`${plainButton} mt-auto px-3 text-xl`}
        onClick={() => {
          if (!isDoubleTap()) onDelete();
        }}
      >
        {buttons.deleteResults}
      </button>
      <button type="button" className={mainButton} onClick={onKeep}>
        {buttons.keepResults}
      </button>
    </main>
  );
}
