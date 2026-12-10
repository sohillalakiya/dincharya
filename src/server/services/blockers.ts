import { and, eq } from "drizzle-orm";
import { workItemLink } from "@/lib/links";
import { excerpt } from "@/lib/notifications";
import { raiseBlockerSchema, resolveBlockerSchema } from "@/lib/validation/blockers";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { blockers } from "@/server/db/schema";
import { actorName, leadRecipients, notify } from "@/server/notify";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { localDate, type WsClock } from "@/server/time";
import { shareWorkItems } from "@/server/work-item-visibility";
import { loadWorkItemForActor } from "./work-items";

type Db = ReturnType<typeof createDb>;

/**
 * Raises a blocker on a work item. Requires `blocker.raise` (any active project member, same shape
 * as `workItem.create`). `raised_on` is the item's workspace's local date at `now` (`localDate`,
 * same helper every other date-stamped row in this app uses), built from the clock fields
 * `loadWorkItemForActor` now carries (Task 6.4). In the same transaction as the insert, notifies the
 * project's leads — falling back to the workspace's admins when the project has none (R4 in the
 * sprint's common-context) — minus the raiser themselves: a project whose only lead raises the
 * blocker notifies nobody (agent's call, matches the sprint's review focus; `notify` itself is a
 * no-op on an empty recipient list, so this doesn't need a special case).
 */
export async function raiseBlocker(db: Db, actor: Actor, input: unknown) {
  const parsed = raiseBlockerSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workItemId, description, now } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, workItemId);
  assertCan(actor, "blocker.raise", { type: "project", projectId: item.projectId, workspaceId: item.workspaceId });

  const ws: WsClock = item;

  return db.transaction(async (tx) => {
    // Leads are told about the blocker, so an item still private to its creator is shared with them.
    await shareWorkItems(tx, [workItemId], now);
    const [blocker] = await tx
      .insert(blockers)
      .values({
        orgId: actor.orgId,
        workItemId,
        description,
        raisedBy: actor.userId,
        raisedAt: now,
        raisedOn: localDate(ws, now),
      })
      .returning();

    const recipientIds = (await leadRecipients(tx, actor.orgId, item.projectId)).filter((id) => id !== actor.userId);
    await notify(tx, {
      orgId: actor.orgId,
      recipientIds,
      type: "blocker_raised",
      payload: {
        blockerId: blocker.id,
        workItemId,
        projectKey: item.projectKey,
        number: item.number,
        title: item.title,
        actorName: await actorName(tx, actor.userId),
        excerpt: excerpt(description),
      },
      link: workItemLink(item.wsSlug, item.projectKey, item.number),
    });

    return blocker;
  });
}

/**
 * Resolves a blocker. `NOT_FOUND` if the blocker is missing or outside the actor's org (scoped the
 * same way every other `*ForActor` lookup in this app is), or if its work item is (`loadWorkItemForActor`
 * covers that for us once we have `blocker.workItemId` — no redundant "load the project chain"
 * helper, per the brief). Requires `blocker.resolve` (the raiser, a project lead, a WS admin, or the
 * Super Admin) — checked before the "already resolved" business rule below so a denied actor never
 * learns the blocker's resolution state (agent's call, same "never a forbidden error" reasoning as
 * every other `assertCan` call in this app). Re-resolving an already-resolved blocker is rejected
 * (`VALIDATION`) rather than silently re-accepted: unlike `undoNoWork`'s idempotent case, resolving
 * twice would silently overwrite `resolved_by`/`resolved_at` (agent's call, per the brief). Sends
 * `blocker_resolved` to the raiser unless they resolved it themselves (self-resolve suppressed, same
 * precedent as `work_item_assigned`'s self-assign suppression).
 */
export async function resolveBlocker(db: Db, actor: Actor, input: unknown) {
  const parsed = resolveBlockerSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { blockerId, now } = parsed.data;

  const [blocker] = await db
    .select()
    .from(blockers)
    .where(and(eq(blockers.id, blockerId), eq(blockers.orgId, actor.orgId)));
  if (!blocker) throw new AppError("NOT_FOUND", "Not found");

  const item = await loadWorkItemForActor(db, actor, blocker.workItemId);
  assertCan(actor, "blocker.resolve", {
    type: "blocker",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    raisedBy: blocker.raisedBy,
  });

  if (blocker.resolvedAt) throw new AppError("VALIDATION", "This blocker is already resolved");

  return db.transaction(async (tx) => {
    const [row] = await tx
      .update(blockers)
      .set({ resolvedAt: now, resolvedBy: actor.userId, updatedAt: now })
      .where(eq(blockers.id, blockerId))
      .returning();

    if (blocker.raisedBy !== actor.userId) {
      await notify(tx, {
        orgId: actor.orgId,
        recipientIds: [blocker.raisedBy],
        type: "blocker_resolved",
        payload: {
          blockerId,
          workItemId: item.id,
          projectKey: item.projectKey,
          number: item.number,
          title: item.title,
          actorName: await actorName(tx, actor.userId),
        },
        link: workItemLink(item.wsSlug, item.projectKey, item.number),
      });
    }

    return row;
  });
}
