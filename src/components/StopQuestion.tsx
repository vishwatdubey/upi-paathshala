import { useText } from "@/languages/LanguageProvider";
import { ChoiceButton, ChoicePair } from "./ScamParts";

/** Asked before stopping, in the lessons and the tests, in case of a wrong tap. */
export function StopQuestion({ onStay, onStop }: { onStay: () => void; onStop: () => void }) {
  const { buttons } = useText();
  return (
    <ChoicePair>
      <ChoiceButton label={buttons.stay} onClick={onStay} />
      <ChoiceButton label={buttons.stop} onClick={onStop} />
    </ChoicePair>
  );
}
