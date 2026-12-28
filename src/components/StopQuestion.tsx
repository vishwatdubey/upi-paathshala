import { ChoiceButton, ChoicePair } from "./ScamParts";

/** Asked before stopping, in the lessons and the tests, in case of a wrong tap. */
export function StopQuestion({ onStay, onStop }: { onStay: () => void; onStop: () => void }) {
  return (
    <ChoicePair>
      <ChoiceButton label="नहीं, जारी रखें" onClick={onStay} />
      <ChoiceButton label="हाँ, रुकें" onClick={onStop} />
    </ChoicePair>
  );
}
