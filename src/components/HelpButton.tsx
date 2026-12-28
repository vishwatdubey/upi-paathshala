import { useText } from "@/languages/LanguageProvider";
import type { Help } from "@/lessons/useHelp";
import { plainButton } from "./buttonStyles";

const labels = {
  idle: "help",
  answering: "help",
  opening: "wait",
  listening: "doneSpeaking",
  thinking: "wait",
} as const satisfies Record<Help["phase"], string>;

export function HelpButton({ help }: { help: Help }) {
  const { buttons } = useText();
  const { phase, line, onTap } = help;
  const isWaiting = phase === "opening" || phase === "thinking";
  const look = isWaiting
    ? "opacity-60"
    : phase === "listening"
      ? "border-red-700! bg-red-700! text-white!"
      : "bg-practice!";

  return (
    <button
      type="button"
      onClick={onTap}
      aria-disabled={isWaiting}
      className={`${plainButton} flex items-center justify-center gap-1 text-2xl whitespace-nowrap ${look} ${
        line === "help.nudge" ? "ring-4 ring-brand" : ""
      } ${phase === "listening" ? "text-xl!" : ""}`}
    >
      {!isWaiting && phase !== "listening" && <MicIcon />}
      {buttons[labels[phase]]}
    </button>
  );
}

function MicIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-7 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}
