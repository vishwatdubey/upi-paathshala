import type { Metadata } from "next";
import { SpotScamLesson } from "./SpotScamLesson";

export const metadata: Metadata = {
  title: "धोखे से बचना सीखें | UPI पाठशाला",
};

export default function SpotScamPage() {
  return <SpotScamLesson />;
}
