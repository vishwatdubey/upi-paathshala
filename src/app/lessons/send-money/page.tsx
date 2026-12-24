import type { Metadata } from "next";
import { SendMoneyLesson } from "./SendMoneyLesson";

export const metadata: Metadata = {
  title: "पैसे भेजना सीखें | UPI पाठशाला",
};

export default function SendMoneyPage() {
  return <SendMoneyLesson />;
}
