import { useEffect } from "react";
import { useLanguage } from "@/languages/LanguageProvider";
import { finishPart, type Part, useProgress } from "./progress";

/** Marks this lesson as done when it ends, and says which part comes next. */
export function useNextPart(lesson: Part, isDone: boolean): Part | null {
  const { code } = useLanguage();
  const progress = useProgress();
  useEffect(() => {
    if (isDone) finishPart(lesson, code);
  }, [lesson, code, isDone]);
  return progress?.next ?? null;
}
