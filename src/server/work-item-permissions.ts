import { can } from "@/server/authz";
import type { Actor } from "@/server/session";

type ProjectRef = { id: string; workspaceId: string };

/**
 * Which of a work item page's gated controls the actor may use, worked out on the server with the
 * same `can()` rules the actions enforce, so the page hides what would only fail. The server still
 * checks every action: this only decides what to show.
 *
 * - `edit`: Edit, Cancel and Un-cancel (`workItem.edit`).
 * - `delete`: Delete (`workItem.edit`, see `canDeleteWorkItem`), planned or not.
 * - `reEstimate`: Re-estimate (`workItem.reEstimate`).
 * - `changeStatus`: Start, Mark done and Reopen (`workItem.changeStatus`).
 * - `assign`: the assignee control (`workItem.assign`).
 * - `tag`: the tag editor (`workItem.tag`).
 * - `deletableNoteIds`: the notes whose Delete shows (`workItemNote.delete`), comments and progress
 *   notes only: overrun and re-estimate notes are permanent history that `deleteNote` refuses.
 * - `resolvableBlockerIds`: the open blockers whose Resolve shows (`blocker.resolve`).
 *
 * Notes and raising a blocker need only `project.view`, which the page already requires, so they are
 * not listed: every project member may comment on and raise a blocker against any item they see (F2).
 */
export type WorkItemPermissions = {
  edit: boolean;
  delete: boolean;
  reEstimate: boolean;
  changeStatus: boolean;
  assign: boolean;
  tag: boolean;
  deletableNoteIds: string[];
  resolvableBlockerIds: string[];
};

export function workItemPermissions(
  actor: Actor,
  project: ProjectRef,
  item: {
    reporterId: string;
    assigneeId: string | null;
    notes: { id: string; kind: string; authorId: string }[];
    blockers: { id: string; raisedBy: string }[];
  },
): WorkItemPermissions {
  const workItem = {
    type: "workItem" as const,
    projectId: project.id,
    workspaceId: project.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  };
  const edit = can(actor, "workItem.edit", workItem);
  return {
    edit,
    delete: edit,
    reEstimate: can(actor, "workItem.reEstimate", workItem),
    changeStatus: can(actor, "workItem.changeStatus", workItem),
    assign: can(actor, "workItem.assign", workItem),
    tag: can(actor, "workItem.tag", workItem),
    deletableNoteIds: item.notes
      .filter(
        (note) =>
          (note.kind === "comment" || note.kind === "progress") &&
          can(actor, "workItemNote.delete", {
          type: "workItemNote",
          projectId: project.id,
          workspaceId: project.workspaceId,
          authorId: note.authorId,
        }),
      )
      .map((note) => note.id),
    resolvableBlockerIds: resolvableBlockerIds(actor, project, item.blockers),
  };
}

/** The blockers whose Resolve the actor may use (`blocker.resolve`): the board uses this on its own. */
export function resolvableBlockerIds(actor: Actor, project: ProjectRef, blockers: { id: string; raisedBy: string }[]): string[] {
  return blockers
    .filter((b) =>
      can(actor, "blocker.resolve", {
        type: "blocker",
        projectId: project.id,
        workspaceId: project.workspaceId,
        raisedBy: b.raisedBy,
      }),
    )
    .map((b) => b.id);
}

/**
 * Whether the actor may delete this work item (`workItem.edit`): the reporter, the project's leads,
 * WS admins and the Super Admin. The list and Today use this on their own, per row.
 */
export function canDeleteWorkItem(actor: Actor, project: ProjectRef, item: { reporterId: string; assigneeId: string | null }): boolean {
  return can(actor, "workItem.edit", {
    type: "workItem",
    projectId: project.id,
    workspaceId: project.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });
}
