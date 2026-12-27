import { PRACTICE_PIN } from "@/lessons/checks";
import { mainButton, plainButton } from "./buttonStyles";
import { NumberPad } from "./NumberPad";

/** The pretend payment app, shared by lesson 1 and both tests. */

type Glowing = {
  /** The tests must not pass it to the review: she has to check that alone. */
  isGlowing?: boolean;
};

export function PracticeHome({ isGlowing, onSend }: Glowing & { onSend: () => void }) {
  return (
    <>
      <div className="rounded-2xl bg-brand/10 px-4 py-6 text-center">
        <p className="text-2xl font-extrabold text-brand-dark">अभ्यास ऐप</p>
        <p className="mt-1 text-xl">यहाँ सब कुछ नकली है</p>
      </div>
      <button type="button" className={mainButton} data-glow={isGlowing} onClick={onSend}>
        पैसे भेजें
      </button>
    </>
  );
}

export function PersonChoices({
  people,
  onChoose,
}: {
  people: readonly { id: string; name: string; initial: string }[];
  onChoose: (id: string) => void;
}) {
  return people.map((person) => (
    <button
      key={person.id}
      type="button"
      className={`${plainButton} flex min-h-18 items-center gap-4 px-4 text-left text-2xl`}
      onClick={() => onChoose(person.id)}
    >
      <span
        aria-hidden="true"
        className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white"
      >
        {person.initial}
      </span>
      {person.name}
    </button>
  ));
}

type Typing = { onDigit: (digit: string) => void; onErase: () => void };

export function AmountEntry({
  amount,
  onDone,
  ...typing
}: Typing & { amount: string; onDone: () => void }) {
  return (
    <>
      <output
        aria-label="रकम"
        className="block text-center text-5xl leading-none font-extrabold"
      >
        ₹{amount}
      </output>
      <NumberPad {...typing} />
      <button type="button" className={mainButton} onClick={onDone}>
        आगे बढ़ें
      </button>
    </>
  );
}

export function PaymentReview({
  name,
  amount,
  isGlowing,
  onConfirm,
}: Glowing & {
  name: string;
  amount: number;
  onConfirm: () => void;
}) {
  return (
    <>
      <dl className="rounded-2xl border-2 border-brand bg-white px-4 py-4">
        <dt className="text-xl">नाम</dt>
        <dd className="text-3xl font-extrabold">{name}</dd>
        <dt className="mt-3 text-xl">रकम</dt>
        <dd className="text-4xl font-extrabold">₹{amount}</dd>
      </dl>
      <button type="button" className={mainButton} data-glow={isGlowing} onClick={onConfirm}>
        सही है
      </button>
    </>
  );
}

export function PinEntry({
  typed,
  warning,
  ...typing
}: Typing & {
  /** How many digits are in. The digits themselves are never shown. */
  typed: number;
  /** Written with the practice PIN, for screens where the guidance does not say it. */
  warning?: string;
}) {
  return (
    <>
      <p className="rounded-2xl bg-practice px-4 py-1 text-center text-2xl font-extrabold">
        अभ्यास पिन: {PRACTICE_PIN}
        {warning && <span className="block text-xl leading-tight">{warning}</span>}
      </p>
      <div
        role="img"
        aria-label={`${PRACTICE_PIN.length} में से ${typed} अंक डाले`}
        className="flex justify-center gap-5"
      >
        {Array.from(PRACTICE_PIN, (_, i) => (
          <span
            key={i}
            className={`size-6 rounded-full border-3 border-brand ${
              i < typed ? "bg-brand" : "bg-white"
            }`}
          />
        ))}
      </div>
      <NumberPad {...typing} />
    </>
  );
}
