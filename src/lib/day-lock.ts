import { eq } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { holidays } from "@/server/db/schema";

type Db = ReturnType<typeof createDb>;

/**
 * The status an entry reads as once the day lock applies. Every read of entries (today view, work
 * item daily log, later the board and summary) runs the raw `plan_entries.status` through this
 * before showing it — the underlying row is never rewritten. A still-`planned` entry past its lock
 * reads as `not_done` ("didn't happen"); every other status passes through unchanged.
 */
export function effectiveEntryStatus(status: string, locked: boolean): string {
  return locked && status === "planned" ? "not_done" : status;
}

/**
 * The EOD note a locked, never-submitted entry reads as: `"no EOD"` rather than whatever's in the
 * row, since the entry was never actually given an end-of-day update. Pass the entry's *original*
 * status here (the same raw value given to `effectiveEntryStatus`, not that function's output) —
 * deciding whether to blank the note depends on what the row actually said, not on the display status.
 */
export function effectiveEodNote(status: string, eodNote: string | null, locked: boolean): string | null {
  return locked && status === "planned" ? "no EOD" : eodNote;
}

/**
 * Holidays of one workspace, as a `Set<string>` of ISO dates. The single-workspace counterpart of
 * `getTodayView`'s own inline holidays query (left as-is there: it batches across several
 * workspaces at once, which this helper doesn't fit) — used by `getWorkItemDetail` and, from Task
 * 6.3, `previousWorkingDay`'s caller, so the same query isn't written a third time.
 */
export async function loadHolidaySet(db: Db, workspaceId: string): Promise<Set<string>> {
  const rows = await db.select({ date: holidays.date }).from(holidays).where(eq(holidays.workspaceId, workspaceId));
  return new Set(rows.map((r) => r.date));
}
