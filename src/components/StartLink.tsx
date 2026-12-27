"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { GuidanceId } from "@/lessons/guidance";
import type { Part } from "@/lessons/progress";
import { playLine } from "@/lessons/voice";

const places = {
  before: { href: "/test/before", line: "before.start" },
  "send-money": { href: "/lessons/send-money", line: "send-money.intro" },
  "spot-scam": { href: "/lessons/spot-scam", line: "spot-scam.intro" },
  after: { href: "/test/after", line: "after.start" },
  results: { href: "/results", line: "results.start" },
} as const satisfies Record<Part, { href: string; line: GuidanceId }>;

/** Starts the first line inside the tap itself, or phones would block it. */
export function StartLink({
  to,
  className,
  children,
}: {
  to: Part;
  className: string;
  children: ReactNode;
}) {
  const { href, line } = places[to];
  return (
    <Link href={href} className={className} onNavigate={() => playLine(line)}>
      {children}
    </Link>
  );
}
