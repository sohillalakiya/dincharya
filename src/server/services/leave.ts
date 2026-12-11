import { and, desc, eq, gte, inArray, isNull, lte } from "drizzle-orm";
import { addLeaveSchema, removeLeaveSchema } from "@/lib/validation/leave";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { leaves, projectMembers, workspaceMembers, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { localDate, type WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

/** True for the Postgres unique-violation raised by `leaves_user_id_date_idx`. */
function isUniqueViolation(error: unknown): boolean {
  return (error as { cause?: { code?: string } })?.cause?.code === "23505";
}

/**
 * Checks `leave.recordFor`/`leave.removeFor` for `userId`: themselves, a lead of one of their
 * active projects, a WS admin of one of their active workspaces, or the Super Admin. Builds the
 * `leaveSubject` resource from the *target*'s own active memberships (not the actor's) — a target
 * with no overlapping membership denies even a real user id, which is what gives `NOT_FOUND` for
 * "lead of a project the target isn't in" without a separate org check.
 */
async function assertLeaveAccess(
  db: Db,
  actor: Actor,
  action: "leave.recordFor" | "leave.removeFor",
  userId: string,
): Promise<void> {
  const [wsRows, projectRows] = await Promise.all([
    db
      .select({ id: workspaceMembers.workspaceId })
      .from(workspaceMembers)
      .where(and(eq(workspaceMembers.userId, userId), isNull(workspaceMembers.removedAt))),
    db
      .select({ id: projectMembers.projectId })
      .from(projectMembers)
      .where(and(eq(projectMembers.userId, userId), isNull(projectMembers.removedAt))),
  ]);

  assertCan(actor, action, {
    type: "leaveSubject",
    targetUserId: userId,
    targetWorkspaceIds: wsRows.map((r) => r.id),
    targetProjectIds: projectRows.map((r) => r.id),
  });
}

/** The earliest local date, across the actor's own active workspaces, at `now` — the self-removal floor. */
export async function earliestOwnDate(db: Db, actor: Actor, now: Date): Promise<string> {
  const wsIds = Object.keys(actor.workspaceRoles);
  if (wsIds.length === 0) return now.toISOString().slice(0, 10);

  const rows = await db
    .select({ timezone: workspaces.timezone, workingDays: workspaces.workingDays, planDueTime: workspaces.planDueTime, eodDueTime: workspaces.eodDueTime })
    .from(workspaces)
    .where(inArray(workspaces.id, wsIds));

  return rows.map((ws) => localDate(ws as WsClock, now)).reduce((earliest, date) => (date < earliest ? date : earliest));
}

/**
 * Records leave for `userId` on `date`. Requires `leave.recordFor` (self, a lead of one of the
 * target's projects, a WS admin of one of the target's workspaces, or the Super Admin). `CONFLICT`
 * on a second row for the same `(userId, date)` (R1).
 */
export async function addLeave(db: Db, actor: Actor, input: unknown) {
  const parsed = addLeaveSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { userId, date, part } = parsed.data;

  await assertLeaveAccess(db, actor, "leave.recordFor", userId);

  try {
    const [leave] = await db.insert(leaves).values({ orgId: actor.orgId, userId, date, part }).returning();
    return leave;
  } catch (error) {
    if (isUniqueViolation(error)) throw new AppError("CONFLICT", "Leave already recorded for this date");
    throw error;
  }
}

/**
 * Removes a leave row. Requires `leave.removeFor` on its owner. A user removing their own leave
 * must target today or a later date (by the earliest local date across their own active
 * workspaces) — `NOT_FOUND` for a past date, so a denied self-removal looks the same as a missing
 * row. Leads and admins removing someone else's leave have no date floor (R2: fixing a mistake,
 * including a past one).
 */
export async function removeLeave(db: Db, actor: Actor, input: unknown) {
  const parsed = removeLeaveSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { leaveId, now } = parsed.data;

  const [leave] = await db.select().from(leaves).where(and(eq(leaves.id, leaveId), eq(leaves.orgId, actor.orgId)));
  if (!leave) throw new AppError("NOT_FOUND", "Not found");

  await assertLeaveAccess(db, actor, "leave.removeFor", leave.userId);

  if (leave.userId === actor.userId) {
    const earliest = await earliestOwnDate(db, actor, now);
    if (leave.date < earliest) throw new AppError("NOT_FOUND", "Not found");
  }

  await db.delete(leaves).where(eq(leaves.id, leaveId));
}

export type MyLeaveRow = { id: string; date: string; part: "full" | "am" | "pm" };

/**
 * `userId`'s leave rows between `from` and `to` (inclusive, either optional), most future-dated
 * first. Requires `leave.recordFor` on them, as recording would: themselves, a lead of one of their
 * projects, a WS admin of one of their workspaces, or the Super Admin. For the MCP `list_leave` tool.
 */
export async function listLeaveFor(db: Db, actor: Actor, userId: string, range: { from?: string; to?: string } = {}): Promise<MyLeaveRow[]> {
  await assertLeaveAccess(db, actor, "leave.recordFor", userId);
  return db
    .select({ id: leaves.id, date: leaves.date, part: leaves.part })
    .from(leaves)
    .where(
      and(
        eq(leaves.userId, userId),
        eq(leaves.orgId, actor.orgId),
        range.from ? gte(leaves.date, range.from) : undefined,
        range.to ? lte(leaves.date, range.to) : undefined,
      ),
    )
    .orderBy(desc(leaves.date));
}

/** The actor's own leave rows, most future-dated first. */
export async function listMyLeave(db: Db, actor: Actor): Promise<MyLeaveRow[]> {
  return db
    .select({ id: leaves.id, date: leaves.date, part: leaves.part })
    .from(leaves)
    .where(eq(leaves.userId, actor.userId))
    .orderBy(desc(leaves.date));
}
