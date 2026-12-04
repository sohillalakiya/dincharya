import { and, asc, between, eq } from "drizzle-orm";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { holidays } from "@/server/db/schema";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/** A workspace's holiday dates in `[from, to]` (inclusive), as a `Set<string>` of ISO dates. No authz: an internal helper for date logic (`isWorkingDay` and friends), not a page read. */
export async function getHolidaySet(db: Db, workspaceId: string, from: string, to: string): Promise<Set<string>> {
  const rows = await db
    .select({ date: holidays.date })
    .from(holidays)
    .where(and(eq(holidays.workspaceId, workspaceId), between(holidays.date, from, to)));
  return new Set(rows.map((r) => r.date));
}

export type HolidayRow = { id: string; date: string; name: string };

/** Every holiday of a workspace, ordered by date, for the settings Holidays tab (`holiday.manage`). */
export async function listHolidays(db: Db, actor: Actor, workspaceId: string): Promise<HolidayRow[]> {
  assertCan(actor, "holiday.manage", { type: "workspace", workspaceId });

  return db
    .select({ id: holidays.id, date: holidays.date, name: holidays.name })
    .from(holidays)
    .where(eq(holidays.workspaceId, workspaceId))
    .orderBy(asc(holidays.date));
}
