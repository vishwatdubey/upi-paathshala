"use client";

import Link from "next/link";
import { playLine } from "@/lessons/voice";
import { mainButton, plainButton } from "./buttonStyles";

const lessons = {
  "send-money": {
    href: "/lessons/send-money",
    label: "शुरू करें",
    look: mainButton,
  },
  "spot-scam": {
    href: "/lessons/spot-scam",
    label: "धोखे से बचना सीखें",
    look: `${plainButton} mt-3 flex items-center justify-center px-4 text-2xl`,
  },
} as const;

/** Starts the first line inside the tap itself, or phones would block it. */
export function StartLink({ lesson }: { lesson: keyof typeof lessons }) {
  const { href, label, look } = lessons[lesson];
  return (
    <Link href={href} className={look} onNavigate={() => playLine(`${lesson}.intro`)}>
      {label}
    </Link>
  );
}
