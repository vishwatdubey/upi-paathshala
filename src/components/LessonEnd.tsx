import type { ReactNode } from "react";
import { useText } from "@/languages/LanguageProvider";
import { mainButton, plainButton } from "./buttonStyles";
import { Garland } from "./drawings";

/** What she has just done, under a garland. Only for a lesson she has finished. */
export function FinishCard({ children }: { children: ReactNode }) {
  return (
    <section className="flex flex-1 flex-col overflow-hidden rounded-3xl border-2 border-practice bg-practice-soft shadow-card">
      <Garland />
      <div className="flex flex-1 flex-col justify-center px-3 pt-1 pb-2">{children}</div>
    </section>
  );
}

/** The last buttons of a lesson or test. The main one is always at the bottom right. */
export function EndButtons({
  main,
  other,
}: {
  main: { label: string; isGlowing: boolean; onClick: () => void };
  other?: { label: string; onClick: () => void } | null;
}) {
  return (
    <div className={other ? "grid grid-cols-[auto_1fr] gap-3" : ""}>
      {other && (
        <button type="button" className={`${plainButton} px-4 text-2xl`} onClick={other.onClick}>
          {other.label}
        </button>
      )}
      <button type="button" className={mainButton} data-glow={main.isGlowing} onClick={main.onClick}>
        {main.label}
      </button>
    </div>
  );
}

/** "Go on" is there only when the path continues. */
export function LessonEnd({
  isGlowing,
  onNext,
  onAgain,
}: {
  isGlowing: boolean;
  onNext: (() => void) | null;
  onAgain: () => void;
}) {
  const { buttons } = useText();
  const again = { label: buttons.again, onClick: onAgain };
  return onNext ? (
    <EndButtons main={{ label: buttons.next, isGlowing, onClick: onNext }} other={again} />
  ) : (
    <EndButtons main={{ ...again, isGlowing: false }} />
  );
}
