"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { resetProgress, useProgress } from "@/lessons/progress";
import { ResultsView } from "./ResultsView";

export function ResultsScreen() {
  const router = useRouter();
  const progress = useProgress();
  const isMissing = progress !== null && progress.after === null;

  // Nothing to show yet, or it has just been deleted.
  useEffect(() => {
    if (isMissing) router.replace("/");
  }, [isMissing, router]);

  if (!progress?.after) return <main className="flex-1" />;
  return (
    <ResultsView
      before={progress.before}
      after={progress.after}
      onHome={() => router.push("/")}
      onDelete={resetProgress}
    />
  );
}
