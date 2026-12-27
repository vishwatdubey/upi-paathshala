import { mainButton, plainButton } from "./buttonStyles";

/** The last buttons of a lesson. "Go on" is there only when the path continues. */
export function LessonEnd({
  isGlowing,
  onNext,
  onAgain,
}: {
  isGlowing: boolean;
  onNext: (() => void) | null;
  onAgain: () => void;
}) {
  return (
    <>
      {onNext && (
        <button type="button" className={mainButton} data-glow={isGlowing} onClick={onNext}>
          आगे बढ़ें
        </button>
      )}
      <button
        type="button"
        className={onNext ? `${plainButton} text-2xl` : mainButton}
        onClick={onAgain}
      >
        फिर से करें
      </button>
    </>
  );
}
