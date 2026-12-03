import { and, eq, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { workItemLink } from "@/lib/links";
import { createWorkItemSchema } from "@/lib/validation/work-items";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projectMembers, projects, workItems, workspaces } from "@/server/db/schema";
import { notify } from "@/server/notify";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

// `createWorkItemSchema` (Task 4.1) plus the literal `source` the create form/flow always sends.
// Not a change to `createWorkItemSchema` itself — composed here, exported so the action wrapper
// (which must validate the same shape at the Server Action boundary) reuses this instead of
// redefining it.
export const createWorkItemWithSourceSchema = createWorkItemSchema.extend({
  source: z.enum(["list", "today"]),
});

/**
 * Creates a work item with the next per-project number and notifies the assignee (R3). Requires
 * `workItem.create` on the item's project. `source: 'today'` forces the assignee to the creator
 * (no notification, self-assignment is always suppressed); `source: 'list'` uses the input's
 * `assigneeId` (must be an active project member, R9) or none.
 */
export async function createWorkItem(
  db: Db,
  actor: Actor,
  input: unknown,
): Promise<{ id: string; number: number }> {
  const parsed = createWorkItemWithSourceSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { projectId, type, title, description, priority, estimateDays, source } = parsed.data;

  return db.transaction(async (tx) => {
    const [project] = await tx
      .select({
        id: projects.id,
        orgId: projects.orgId,
        workspaceId: projects.workspaceId,
        key: projects.key,
        wsSlug: workspaces.slug,
      })
      .from(projects)
      .innerJoin(workspaces, eq(projects.workspaceId, workspaces.id))
      .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
    if (!project) throw new AppError("NOT_FOUND", "Not found");

    assertCan(actor, "workItem.create", {
      type: "project",
      projectId: project.id,
      workspaceId: project.workspaceId,
    });

    let assigneeId: string | null;
    if (source === "today") {
      assigneeId = actor.userId;
    } else {
      assigneeId = parsed.data.assigneeId ?? null;
      if (assigneeId) {
        const [membership] = await tx
          .select({ id: projectMembers.id })
          .from(projectMembers)
          .where(
            and(
              eq(projectMembers.projectId, project.id),
              eq(projectMembers.userId, assigneeId),
              isNull(projectMembers.removedAt),
            ),
          );
        if (!membership) throw new AppError("VALIDATION", "Assignee must be an active member of this project");
      }
    }

    const [{ next }] = await tx
      .update(projects)
      .set({ nextItemNumber: sql`${projects.nextItemNumber} + 1` })
      .where(eq(projects.id, project.id))
      .returning({ next: projects.nextItemNumber });
    const number = next - 1;

    const [row] = await tx
      .insert(workItems)
      .values({
        orgId: project.orgId,
        projectId: project.id,
        number,
        type,
        title,
        description,
        priority,
        status: "open",
        assigneeId,
        reporterId: actor.userId,
        estimateDays,
        originalEstimateDays: estimateDays,
      })
      .returning({ id: workItems.id });

    if (assigneeId && assigneeId !== actor.userId) {
      await notify(tx, {
        orgId: project.orgId,
        recipientIds: [assigneeId],
        type: "work_item_assigned",
        payload: { workItemId: row.id, projectKey: project.key, number },
        link: workItemLink(project.wsSlug, project.key, number),
      });
    }

    return { id: row.id, number };
  });
}
