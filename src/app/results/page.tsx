import type { Metadata } from "next";
import { ResultsScreen } from "./ResultsScreen";

export const metadata: Metadata = {
  title: "आपका नतीजा | UPI पाठशाला",
};

export default function ResultsPage() {
  return <ResultsScreen />;
}
