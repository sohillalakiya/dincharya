import { localDate, type WsClock } from "@/server/time";

/**
 * True when `date` (a workspace-local `yyyy-MM-dd` string) falls on or after the local date of
 * `joinedAt` and, when `removedAt` is set, strictly before the local date of `removedAt` — the day a
 * membership is removed no longer counts as a member day.
 */
export function isMemberOn(m: { joinedAt: Date; removedAt: Date | null }, date: string, ws: WsClock): boolean {
  if (localDate(ws, m.joinedAt) > date) return false;
  if (m.removedAt === null) return true;
  return date < localDate(ws, m.removedAt);
}
