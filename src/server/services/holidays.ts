import { and, eq } from "drizzle-orm";
import { addHolidaySchema, removeHolidaySchema } from "@/lib/validation/holidays";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { holidays, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/** True for the Postgres unique-violation raised by `holidays_workspace_id_date_idx`. */
function isUniqueViolation(error: unknown): boolean {
  return (error as { cause?: { code?: string } })?.cause?.code === "23505";
}

/**
 * Adds a holiday to a workspace. Requires `holiday.manage` (WS admin, Super Admin). `NOT_FOUND` if
 * the workspace is missing or outside the actor's org. `CONFLICT` on a second row for the same
 * `(workspaceId, date)`.
 */
export async function addHoliday(db: Db, actor: Actor, input: unknown) {
  const parsed = addHolidaySchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workspaceId, date, name } = parsed.data;

  const [ws] = await db.select({ id: workspaces.id }).from(workspaces).where(and(eq(workspaces.id, workspaceId), eq(workspaces.orgId, actor.orgId)));
  if (!ws) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "holiday.manage", { type: "workspace", workspaceId });

  try {
    const [holiday] = await db.insert(holidays).values({ orgId: actor.orgId, workspaceId, date, name }).returning();
    return holiday;
  } catch (error) {
    if (isUniqueViolation(error)) throw new AppError("CONFLICT", "A holiday already exists for this date");
    throw error;
  }
}

/** Removes a holiday. Requires `holiday.manage` on its workspace; `NOT_FOUND` if missing or outside the actor's org. */
export async function removeHoliday(db: Db, actor: Actor, input: unknown) {
  const parsed = removeHolidaySchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { holidayId } = parsed.data;

  const [holiday] = await db.select().from(holidays).where(and(eq(holidays.id, holidayId), eq(holidays.orgId, actor.orgId)));
  if (!holiday) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "holiday.manage", { type: "workspace", workspaceId: holiday.workspaceId });

  await db.delete(holidays).where(eq(holidays.id, holidayId));
}
