import { TeacherWelcome } from "@/components/Teacher";
import { WelcomeActions } from "./WelcomeActions";

export default function WelcomePage() {
  return (
    <WelcomeActions>
      <h1 className="text-center text-5xl leading-tight font-extrabold text-brand">
        UPI पाठशाला
      </h1>
      <p className="text-center text-2xl leading-snug font-semibold">
        नकली पैसों से UPI चलाना सीखें, आराम से और बिना डर के।
      </p>
      {/* She takes whatever height is left, so the buttons never move off the screen. */}
      <div className="relative mt-2 min-h-32 flex-1 overflow-hidden rounded-3xl bg-practice-soft">
        <TeacherWelcome className="absolute inset-x-0 bottom-0 h-[96%] w-full" />
      </div>
    </WelcomeActions>
  );
}
