import { visitorLimit } from "@/lessons/helpSettings";

/**
 * Counts requests per visitor address, in memory only and never logged.
 * Each running copy of the server keeps its own count.
 */
const visitors = new Map<string, { count: number; until: number }>();

export function isOverLimit(address: string): boolean {
  const now = Date.now();
  for (const [key, { until }] of visitors) if (until <= now) visitors.delete(key);

  const visitor = visitors.get(address) ?? {
    count: 0,
    until: now + visitorLimit.windowMs,
  };
  visitor.count++;
  visitors.set(address, visitor);
  return visitor.count > visitorLimit.requests;
}
