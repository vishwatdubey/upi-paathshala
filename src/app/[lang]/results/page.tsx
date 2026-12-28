import type { Metadata } from "next";
import { currentLanguage } from "@/languages/current";
import { ResultsScreen } from "./ResultsScreen";

export async function generateMetadata(): Promise<Metadata> {
  const { titles } = await currentLanguage();
  return { title: titles.results };
}

export default function ResultsPage() {
  return <ResultsScreen />;
}
