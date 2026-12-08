import { and, eq, inArray, isNotNull, isNull, or, sql, type SQL } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { projects, workItems } from "@/server/db/schema";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;
/** A database handle or an open transaction. */
type Tx = Pick<Db, "update">;

/**
 * A work item created from Today is private to its reporter until it is first in a submitted plan
 * (user's call, 2026-12-07): until then nobody else, not a lead, a WS admin or the Super Admin, sees
 * it anywhere, and acting on it by id gives `NOT_FOUND`. `shared_at` records when it became visible
 * and is never cleared, so removing it from the plan later does not hide it again.
 *
 * On top of that, a plain project member sees only their own items (user's call, 2026-12-08): those
 * assigned to them, those they reported, and unassigned ones they could pick up — never an item
 * assigned to someone else. The project's lead, a workspace admin and the Super Admin see every
 * item, the same people `canSeeWholeBoard` lets see every row of the board.
 *
 * Add this to every query that reads work items for someone to see or act on.
 */
export function visibleWorkItem(actor: Actor): SQL {
  const shared = or(isNotNull(workItems.sharedAt), eq(workItems.reporterId, actor.userId))!;
  if (actor.isSuperAdmin) return shared;

  const leadProjectIds = Object.entries(actor.projectRoles)
    .filter(([, role]) => role === "lead")
    .map(([id]) => id);
  const adminWorkspaceIds = Object.entries(actor.workspaceRoles)
    .filter(([, role]) => role === "admin")
    .map(([id]) => id);

  const scope = or(
    eq(workItems.assigneeId, actor.userId),
    eq(workItems.reporterId, actor.userId),
    isNull(workItems.assigneeId),
    leadProjectIds.length > 0 ? inArray(workItems.projectId, leadProjectIds) : undefined,
    adminWorkspaceIds.length > 0
      ? sql`${workItems.projectId} in (select ${projects.id} from ${projects} where ${inArray(projects.workspaceId, adminWorkspaceIds)})`
      : undefined,
  )!;
  return and(shared, scope)!;
}

/** For views about the team rather than one viewer (digests, the 30-day summary): shared items only. */
export const sharedWorkItem: SQL = isNotNull(workItems.sharedAt);

/**
 * Makes the given items visible to their project, if they are not already. Called when an item
 * reaches a submitted plan (submitting the plan, or adding to an already-submitted one), when a
 * blocker is raised on it (leads are notified), and when it is assigned to someone else.
 */
export async function shareWorkItems(tx: Tx, ids: string[], now: Date = new Date()): Promise<void> {
  if (ids.length === 0) return;
  await tx
    .update(workItems)
    .set({ sharedAt: now })
    .where(and(inArray(workItems.id, [...new Set(ids)]), isNull(workItems.sharedAt)));
}
