import type { Metadata } from "next";
import { currentLanguage } from "@/languages/current";
import { SpotScamLesson } from "./SpotScamLesson";

export async function generateMetadata(): Promise<Metadata> {
  const { titles } = await currentLanguage();
  return { title: titles.spotScam };
}

export default function SpotScamPage() {
  return <SpotScamLesson />;
}
