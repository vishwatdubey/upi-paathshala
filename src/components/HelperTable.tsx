import type { TestResult } from "@/lessons/progress";
import { useDoubleTap } from "@/lessons/useDoubleTap";
import { mainButton, plainButton } from "./buttonStyles";

type Results = { before: TestResult | null; after: TestResult | null };

const rows: { label: string; show: (result: TestResult) => string }[] = [
  { label: "पूरा किया", show: ({ finished }) => (finished ? "हाँ" : "नहीं") },
  { label: "गलतियाँ", show: ({ mistakes }) => String(mistakes) },
  { label: "समय", show: ({ seconds }) => showTime(seconds) },
  {
    label: "धोखे से बचे",
    show: ({ avoidedScam }) =>
      avoidedScam === null ? "पता नहीं" : avoidedScam ? "हाँ" : "नहीं",
  },
];

function showTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = `${seconds % 60} सेकंड`;
  return minutes > 0 ? `${minutes} मिनट ${rest}` : rest;
}

/** The plain numbers, for the person helping her. She is never shown these first. */
export function HelperTable({ before, after }: Results) {
  return (
    <table className="w-full border-collapse bg-white text-left text-lg leading-tight tall:text-xl tall:leading-tight tall:[&_:is(td,th)]:py-4.5">
      <thead>
        <tr>
          <td className="border-2 border-line px-2 py-2" />
          <th scope="col" className="border-2 border-line px-2 py-2">पहले</th>
          <th scope="col" className="border-2 border-line px-2 py-2">बाद में</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ label, show }) => (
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
  const isDoubleTap = useDoubleTap("reset");
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-3 px-4 pt-3 pb-3">
      <h1 className="text-[1.75rem] leading-tight font-extrabold text-brand">पुराना नतीजा मिटा दें?</h1>
      <p className="rounded-2xl border-2 border-practice bg-practice-soft px-4 py-2 text-xl leading-snug font-semibold">
        पहले इस तालिका का स्क्रीनशॉट ले लीजिए। मिटाने के बाद यह वापस नहीं आएगी।
      </p>
      <HelperTable {...results} />
      <button
        type="button"
        className={`${plainButton} mt-auto px-3 text-xl`}
        onClick={() => {
          if (!isDoubleTap()) onDelete();
        }}
      >
        हाँ, मिटाकर नए व्यक्ति के लिए शुरू करें
      </button>
      <button type="button" className={mainButton} onClick={onKeep}>
        नहीं, रहने दें
      </button>
    </main>
  );
}
