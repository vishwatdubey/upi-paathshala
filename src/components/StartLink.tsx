"use client";

import Link from "next/link";
import { playLine } from "@/lessons/voice";
import { mainButton } from "./buttonStyles";

/** Starts the first line inside the tap itself, or phones would block it. */
export function StartLink() {
  return (
    <Link
      href="/lessons/send-money"
      className={mainButton}
      onNavigate={() => playLine("send-money.intro")}
    >
      शुरू करें
    </Link>
  );
}
