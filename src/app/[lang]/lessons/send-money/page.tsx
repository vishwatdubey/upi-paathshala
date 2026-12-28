import type { Metadata } from "next";
import { currentLanguage } from "@/languages/current";
import { SendMoneyLesson } from "./SendMoneyLesson";

export async function generateMetadata(): Promise<Metadata> {
  const { titles } = await currentLanguage();
  return { title: titles.sendMoney };
}

export default function SendMoneyPage() {
  return <SendMoneyLesson />;
}
