import { helpLimits } from "@/lessons/helpSettings";

/**
 * Counts questions per visitor address, in memory only and never logged.
 * For development only: the live site counts in Upstash, see `limits.ts`.
 */
const visitors = new Map<string, { count: number; until: number }>();

export function isOverLimit(address: string, limit: number): boolean {
  const now = Date.now();
  for (const [key, { until }] of visitors) if (until <= now) visitors.delete(key);

  const visitor = visitors.get(address) ?? {
    count: 0,
    until: now + helpLimits.visitorWindowMs,
  };
  visitor.count++;
  visitors.set(address, visitor);
  return visitor.count > limit;
}
