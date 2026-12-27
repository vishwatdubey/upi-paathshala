import { WelcomeActions } from "./WelcomeActions";

export default function WelcomePage() {
  return (
    <WelcomeActions>
      <div className="flex flex-1 flex-col justify-center text-center">
        <h1 className="text-5xl leading-tight font-extrabold text-brand">
          UPI पाठशाला
        </h1>
        <p className="mt-6 text-2xl leading-relaxed">
          नकली पैसों से UPI चलाना सीखें, आराम से और बिना डर के।
        </p>
      </div>
    </WelcomeActions>
  );
}
