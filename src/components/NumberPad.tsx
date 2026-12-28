import { useText } from "@/languages/LanguageProvider";
import { appButton } from "./buttonStyles";

const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

/** Our own keys, so the phone keyboard and its autofill never appear. */
export function NumberPad({
  onDigit,
  onErase,
}: {
  onDigit: (digit: string) => void;
  onErase: () => void;
}) {
  const { buttons } = useText();
  return (
    <div className="grid flex-1 auto-rows-fr grid-cols-3 gap-1.5">
      {digits.map((digit) => (
        <button
          key={digit}
          type="button"
          onClick={() => onDigit(digit)}
          className={`${appButton} text-3xl ${digit === "0" ? "col-start-2" : ""}`}
        >
          {digit}
        </button>
      ))}
      <button type="button" onClick={onErase} className={`${appButton} text-xl`}>
        {buttons.erase}
      </button>
    </div>
  );
}
