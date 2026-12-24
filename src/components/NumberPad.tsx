import { plainButton } from "./buttonStyles";

const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

/** Our own keys, so the phone keyboard and its autofill never appear. */
export function NumberPad({
  onDigit,
  onErase,
}: {
  onDigit: (digit: string) => void;
  onErase: () => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {digits.map((digit) => (
        <button
          key={digit}
          type="button"
          onClick={() => onDigit(digit)}
          className={`${plainButton} text-3xl ${digit === "0" ? "col-start-2" : ""}`}
        >
          {digit}
        </button>
      ))}
      <button
        type="button"
        onClick={onErase}
        className={`${plainButton} text-xl`}
      >
        मिटाएँ
      </button>
    </div>
  );
}
