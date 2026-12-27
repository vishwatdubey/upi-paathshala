import { plainButton } from "./buttonStyles";

/** The pretend scam, shared by lesson 2 and both tests. No PIN can be typed here. */

export function ScamMessage({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border-2 border-foreground/30 bg-white px-4 py-3">
      <p className="text-xl font-extrabold">अनजान नंबर</p>
      <p className="mt-1 text-2xl leading-snug">{text}</p>
    </div>
  );
}

export function ScamPage({ prize }: { prize: string }) {
  return (
    <div className="rounded-2xl border-2 border-foreground/30 bg-white px-4 py-5 text-center">
      <p className="text-5xl font-extrabold">{prize}</p>
      <p className="mt-2 text-2xl leading-snug">पाने के लिए पिन डालिए</p>
    </div>
  );
}

/** Every choice looks the same, so the design never gives the answer away. */
export function ChoiceButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`${plainButton} min-h-16 px-4 text-2xl`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
