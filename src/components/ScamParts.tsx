import type { ReactNode } from "react";
import { useText } from "@/languages/LanguageProvider";
import { plainButton } from "./buttonStyles";

/** The pretend scam, shared by lesson 2 and both tests. No PIN can be typed here. */

/** A phone screen that belongs to someone else, so it does not look like our app. */
function OtherScreen({ top, children }: { top: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-1 flex-col overflow-hidden rounded-3xl border-2 border-foreground/40 bg-phone shadow-card">
      <div className="flex min-h-13 items-center gap-3 border-b border-foreground/20 bg-white px-3 py-1.5">
        {top}
      </div>
      {children}
    </section>
  );
}

/**
 * Looks like any message on a phone. No red, no warning sign and no prize
 * picture, so only the words can tell her what it is.
 */
export function ScamMessage({
  text,
  isSmall = false,
}: {
  text: string;
  /** Only while a long help answer needs the room. */
  isSmall?: boolean;
}) {
  const { screen } = useText();
  return (
    <OtherScreen
      top={
        <>
          <svg aria-hidden="true" viewBox="0 0 40 40" className="size-10 shrink-0 rounded-full bg-phone">
            <circle cx="20" cy="15" r="7" fill="#5b6770" />
            <path d="M6 38q0-14 14-14t14 14z" fill="#5b6770" />
          </svg>
          <p className="text-xl font-extrabold">{screen.unknownNumber}</p>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center p-2">
        <div className="mr-3 rounded-2xl rounded-tl-none bg-white px-3 py-1.5 shadow-card">
          <p
            className={`font-semibold ${
              isSmall ? "text-[1.375rem] leading-snug" : "text-[2rem] leading-[1.4] tall:text-[2.5rem]"
            }`}
          >
            {text}
          </p>
          {/* The same in the lesson and both tests, so it cannot be a hint. */}
          <p className="text-right text-base leading-tight text-foreground/75">10:30</p>
        </div>
      </div>
    </OtherScreen>
  );
}

/** Looks like any page the phone has opened. */
export function ScamPage({ prize }: { prize: string }) {
  const { screen } = useText();
  return (
    <OtherScreen
      top={
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-7 shrink-0"
            fill="none"
            stroke="#5b6770"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3q-8 9 0 18M12 3q8 9 0 18" />
          </svg>
          <span aria-hidden="true" className="h-7 flex-1 rounded-full bg-phone" />
        </>
      }
    >
      <div className="m-2 flex flex-1 flex-col items-center justify-center rounded-2xl bg-white px-3 py-2 text-center shadow-card">
        <p className="text-6xl leading-tight font-extrabold tall:text-8xl">{prize}</p>
        <p className="text-[1.75rem] leading-snug font-semibold tall:text-4xl">{screen.pinForPrize}</p>
      </div>
    </OtherScreen>
  );
}

/** Two equal choices side by side, always at the bottom of the screen. */
export function ChoicePair({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3">{children}</div>;
}

/** Every choice looks the same, so the design never gives the answer away. */
export function ChoiceButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className={`${plainButton} min-h-16 px-1 text-2xl`} onClick={onClick}>
      {label}
    </button>
  );
}
