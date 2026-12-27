"use client";

import { useState } from "react";
import { ResultsView } from "@/app/results/ResultsView";
import { plainButton } from "@/components/buttonStyles";
import { resultCases } from "@/lessons/resultCases";

/**
 * Laptop only: shows every results message with made-up results. Files named
 * `.dev.tsx` are pages only in `npm run dev` (see next.config.ts), so this one
 * is not part of the live site at all. It never touches saved results.
 */
export default function ResultsPreview() {
  const [index, setIndex] = useState<number | null>(null);
  const close = () => setIndex(null);

  if (index !== null) {
    const { before, after } = resultCases[index];
    return <ResultsView before={before} after={after} onHome={close} onDelete={close} />;
  }
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-2 px-4 py-4">
      <h1 className="text-xl font-bold">Results preview (laptop only)</h1>
      {resultCases.map(({ name }, i) => (
        <button
          key={name}
          type="button"
          className={`${plainButton} px-3 text-left text-lg`}
          onClick={() => setIndex(i)}
        >
          {i + 1}. {name}
        </button>
      ))}
    </main>
  );
}
