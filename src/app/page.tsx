import Link from "next/link";
import { mainButton } from "@/components/buttonStyles";

export default function WelcomePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-8">
      <div className="flex flex-1 flex-col justify-center text-center">
        <h1 className="text-5xl leading-tight font-extrabold text-brand">
          UPI पाठशाला
        </h1>
        <p className="mt-6 text-2xl leading-relaxed">
          नकली पैसों से UPI चलाना सीखें, आराम से और बिना डर के।
        </p>
      </div>

      <Link href="/lessons/send-money" className={mainButton}>
        शुरू करें
      </Link>
    </main>
  );
}
