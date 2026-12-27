import type { TestResult } from "@/lessons/progress";
import { useDoubleTap } from "@/lessons/useDoubleTap";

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
    <table className="w-full border-collapse bg-white text-left text-lg leading-tight">
      <thead>
        <tr>
          <td className="border border-brand/30 px-2 py-2" />
          <th scope="col" className="border border-brand/30 px-2 py-2">पहले</th>
          <th scope="col" className="border border-brand/30 px-2 py-2">बाद में</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ label, show }) => (
          <tr key={label}>
            <th scope="row" className="border border-brand/30 px-2 py-2">{label}</th>
            <td className="border border-brand/30 px-2 py-2">{before ? show(before) : "–"}</td>
            <td className="border border-brand/30 px-2 py-2">{after ? show(after) : "–"}</td>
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
  const button =
    "min-h-14 rounded-2xl border-2 border-brand px-3 text-xl font-extrabold focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand";
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-4">
      <h1 className="text-2xl font-extrabold">पुराना नतीजा मिटा दें?</h1>
      <p className="rounded-2xl bg-practice px-4 py-3 text-xl leading-snug font-semibold">
        पहले इस तालिका का स्क्रीनशॉट ले लीजिए। मिटाने के बाद यह वापस नहीं आएगी।
      </p>
      <HelperTable {...results} />
      <button type="button" className={`${button} bg-brand text-white`} onClick={onKeep}>
        नहीं, रहने दें
      </button>
      <button
        type="button"
        className={`${button} bg-white text-brand-dark`}
        onClick={() => {
          if (!isDoubleTap()) onDelete();
        }}
      >
        हाँ, मिटाकर नए व्यक्ति के लिए शुरू करें
      </button>
    </main>
  );
}
