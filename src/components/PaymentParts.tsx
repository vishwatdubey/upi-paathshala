import type { ReactNode } from "react";
import { useText } from "@/languages/LanguageProvider";
import { fill } from "@/languages/text";
import type { PersonId } from "@/languages/types";
import { PRACTICE_PIN } from "@/lessons/checks";
import { appButton, mainButton } from "./buttonStyles";
import { MoneyPicture, ShopPicture } from "./drawings";
import { NextIcon } from "./icons";
import { NumberPad } from "./NumberPad";

/** The pretend payment app, shared by lesson 1 and both tests. */

type Glowing = {
  /** The tests must not pass it to the review: she has to check that alone. */
  isGlowing?: boolean;
};

export type Payee = {
  name: string;
  initial: string;
  /** Lesson 1 only. In a test, a shop picture would show if the name is right. */
  isShop?: boolean;
};

/** The same on every screen, in the lesson and in both tests. */
const PRACTICE_BALANCE = "₹1,000";

/** Shop names in English letters are wider. A name longer than this is written a little smaller. */
const LONG_NAME = 17;

/** Makes the practice look like an app on a phone. Our own design, with pretend money. */
function PracticeApp({ top, children }: { top: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-1 flex-col overflow-hidden rounded-3xl border-2 border-brand-dark bg-brand-soft shadow-card">
      {top}
      {children}
    </section>
  );
}

function AppBar({ title, hasBalance = true }: { title: string; hasBalance?: boolean }) {
  const { screen } = useText();
  return (
    <div className="flex min-h-14 items-center justify-between bg-brand px-4 py-1 text-white">
      <h2 className="text-2xl leading-tight font-extrabold">{title}</h2>
      {hasBalance && (
        <p className="text-right text-base leading-tight font-semibold">
          {screen.pretendBalance}
          <span className="block text-2xl leading-tight font-extrabold">{PRACTICE_BALANCE}</span>
        </p>
      )}
    </div>
  );
}

function PayeePicture({ payee, size }: { payee: Payee; size: string }) {
  return payee.isShop ? (
    <ShopPicture className={`${size} shrink-0`} />
  ) : (
    <Initial className={size}>{payee.initial}</Initial>
  );
}

function Initial({ className, children }: { className: string; children: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-practice text-2xl font-extrabold text-brand-dark ${className}`}
    >
      {children}
    </span>
  );
}

export function PracticeHome({ isGlowing, onSend }: Glowing & { onSend: () => void }) {
  const { buttons, screen } = useText();
  return (
    <>
      <PracticeApp top={<AppBar title={screen.practiceApp} hasBalance={false} />}>
        <div className="flex flex-1 flex-col items-center justify-center gap-2 p-3 text-center">
          {/* Shrinks away when a long help answer needs the room. */}
          <div className="relative max-h-36 w-full flex-1 tall:max-h-52">
            <MoneyPicture className="absolute inset-0 size-full" />
          </div>
          <p className="text-[1.375rem] leading-tight font-semibold">
            {screen.pretendBalance}
            <span className="block text-5xl leading-tight font-extrabold text-brand-dark tall:text-7xl">
              {PRACTICE_BALANCE}
            </span>
          </p>
          <p className="text-[1.375rem] leading-tight">{screen.allPretend}</p>
        </div>
      </PracticeApp>
      <button type="button" className={mainButton} data-glow={isGlowing} onClick={onSend}>
        {buttons.sendMoney}
      </button>
    </>
  );
}

/** Every name looks the same: a shop picture on one of them would give the answer away. */
export function PersonChoices({
  people,
  onChoose,
}: {
  people: readonly { id: PersonId }[];
  onChoose: (id: PersonId) => void;
}) {
  const { buttons, people: names } = useText();
  return (
    <PracticeApp top={<AppBar title={buttons.sendMoney} />}>
      <div className="flex flex-1 flex-col gap-2 p-3">
        {people.map(({ id }) => (
          <button
            key={id}
            type="button"
            className={`${appButton} flex min-h-16 flex-1 items-center gap-3 px-3 text-left text-[1.625rem] leading-tight`}
            onClick={() => onChoose(id)}
          >
            <Initial className="size-14">{names[id].initial}</Initial>
            <span className="flex-1">{names[id].name}</span>
            <NextIcon />
          </button>
        ))}
      </div>
    </PracticeApp>
  );
}

type Typing = { onDigit: (digit: string) => void; onErase: () => void };

export function AmountEntry({
  payee,
  amount,
  onDone,
  ...typing
}: Typing & { payee: Payee; amount: string; onDone: () => void }) {
  const { buttons, screen } = useText();
  // Beside a long amount, a long name would take three lines.
  const isTight = payee.name.length > LONG_NAME && amount.length > 4;
  return (
    <>
      <PracticeApp
        top={
          <div className="flex items-center gap-2 bg-brand px-2 py-1 text-white">
            <PayeePicture payee={payee} size="size-11" />
            <p className={`flex-1 leading-[1.15] font-semibold ${isTight ? "text-base" : "text-xl"}`}>{payee.name}</p>
            <output
              aria-label={screen.amount}
              className="block pr-1 text-right text-[2.75rem] leading-none font-extrabold"
            >
              ₹{amount}
            </output>
          </div>
        }
      >
        <div className="flex flex-1 flex-col p-1.5">
          <NumberPad {...typing} />
        </div>
      </PracticeApp>
      <button type="button" className={mainButton} onClick={onDone}>
        {buttons.next}
      </button>
    </>
  );
}

export function PaymentReview({
  payee,
  amount,
  isGlowing,
  onConfirm,
}: Glowing & {
  payee: Payee;
  amount: number;
  onConfirm: () => void;
}) {
  const { buttons, screen } = useText();
  const isLong = payee.name.length > LONG_NAME;
  return (
    <>
      <PracticeApp top={<AppBar title={buttons.sendMoney} />}>
        <dl className="m-2 flex flex-1 flex-col justify-evenly rounded-2xl bg-white px-4 shadow-card">
          <div className="flex items-center gap-3">
            <PayeePicture payee={payee} size="size-14 tall:size-20" />
            <div>
              <dt className="text-xl leading-tight">{screen.name}</dt>
              <dd
                className={`leading-tight font-extrabold tall:text-4xl ${isLong ? "text-2xl" : "text-[1.75rem]"}`}
              >
                {payee.name}
              </dd>
            </div>
          </div>
          <div className="border-t-2 border-line">
            <dt className="text-xl leading-tight">{screen.amount}</dt>
            <dd className={`leading-none font-extrabold tall:text-8xl ${isLong ? "text-[2.5rem]" : "text-5xl"}`}>
              ₹{amount}
            </dd>
          </div>
        </dl>
      </PracticeApp>
      <button type="button" className={mainButton} data-glow={isGlowing} onClick={onConfirm}>
        {buttons.looksRight}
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
  const { screen } = useText();
  return (
    <PracticeApp
      top={
        <p className="bg-practice px-4 py-1 text-center text-2xl leading-snug font-extrabold">
          {fill(screen.practicePin, { pin: PRACTICE_PIN })}
          {warning && <span className="block text-xl leading-tight">{warning}</span>}
        </p>
      }
    >
      <div className="flex flex-1 flex-col gap-2 p-1.5 pt-2">
        <div
          role="img"
          aria-label={fill(screen.pinTyped, { total: PRACTICE_PIN.length, typed })}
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
      </div>
    </PracticeApp>
  );
}

/** The practice payment has gone through. Only after every check was passed. */
export function PaymentDone({ payee, amount }: { payee: Payee; amount: number }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-evenly text-center">
      <svg aria-hidden="true" viewBox="0 0 48 48" className="size-16 tall:size-28">
        <circle cx="24" cy="24" r="23" fill="#0f5257" />
        <path d="M14 25l7 7 14-15" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="text-6xl leading-none font-extrabold text-brand-dark tall:text-8xl">₹{amount}</p>
      <p className="flex items-center gap-3 text-[1.625rem] leading-tight font-extrabold tall:text-3xl">
        <PayeePicture payee={payee} size="size-14 tall:size-20" />
        {payee.name}
      </p>
    </div>
  );
}
