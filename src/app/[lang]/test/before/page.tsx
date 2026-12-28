import type { Metadata } from "next";
import { currentLanguage } from "@/languages/current";
import { SoloTest } from "../SoloTest";

export async function generateMetadata(): Promise<Metadata> {
  const { titles } = await currentLanguage();
  return { title: titles.alone };
}

export default function BeforeTestPage() {
  return <SoloTest test="before" />;
}
