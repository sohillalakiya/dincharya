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
 * Every other item is seen by everyone in its project (F2, user's call 2026-12-10): its members and
 * leads, the workspace's admins and the Super Admin. Who may change it is up to `can()`; a plain
 * member may only comment on and raise blockers against items that aren't theirs.
 *
 * Add this to every query that reads work items for someone to see or act on.
 */
export function visibleWorkItem(actor: Actor): SQL {
  const shared = or(isNotNull(workItems.sharedAt), eq(workItems.reporterId, actor.userId))!;
  if (actor.isSuperAdmin) return shared;

  const projectIds = Object.keys(actor.projectRoles);
  const adminWorkspaceIds = Object.entries(actor.workspaceRoles)
    .filter(([, role]) => role === "admin")
    .map(([id]) => id);

  const inActorProjects =
    or(
      projectIds.length > 0 ? inArray(workItems.projectId, projectIds) : undefined,
      adminWorkspaceIds.length > 0
        ? sql`${workItems.projectId} in (select ${projects.id} from ${projects} where ${inArray(projects.workspaceId, adminWorkspaceIds)})`
        : undefined,
    ) ?? sql`false`;
  return and(shared, inActorProjects)!;
}

/**
 * A plain member's own items: assigned to them, reported by them, or unassigned. The board's member
 * view (one row, their own items and blockers) still reads only these, as it did before F2 widened
 * `visibleWorkItem`; leads and admins see the whole board instead (`canSeeWholeBoard`).
 */
export function ownWorkItem(actor: Actor): SQL {
  return or(eq(workItems.assigneeId, actor.userId), eq(workItems.reporterId, actor.userId), isNull(workItems.assigneeId))!;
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
