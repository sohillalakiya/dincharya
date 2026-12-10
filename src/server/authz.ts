import { AppError } from "./result";
import type { Actor } from "./session";

export type Action =
  | "workspace.create"
  | "workspace.view"
  | "workspace.manage"
  | "wsAdmin.manage"
  | "superAdmin.manage"
  | "user.manage"
  | "user.create"
  | "user.removeFromWorkspace"
  | "workspaceMember.promote"
  | "project.manage"
  | "project.view"
  | "workItem.create"
  | "workItem.changeStatus"
  | "workItem.assign"
  | "workItem.tag"
  | "workItem.edit"
  | "workItem.reEstimate"
  | "workItemNote.delete"
  | "tag.manage"
  | "dayPlan.own"
  | "blocker.raise"
  | "blocker.resolve"
  | "leave.recordFor"
  | "leave.removeFor"
  | "holiday.manage";

/**
 * What the action is done to, built by the caller from data it already loaded in the actor's org.
 * - `org`: org-wide actions with no single target (`workspace.create`, `wsAdmin.manage`, `superAdmin.manage`).
 * - `workspace`: `workspace.view`, `workspace.manage`, `user.create`, `project.manage`, `tag.manage`.
 * - `user`: the target user's active memberships, for `user.manage`.
 * - `workspaceMember`: the target's active membership in one workspace, for `user.removeFromWorkspace`
 *   and `workspaceMember.promote` (make a plain member an admin of that workspace).
 * - `project`: one project and its workspace, for `project.view`.
 * - `workItem`: one work item, its project and workspace, its reporter and current assignee, for
 *   `workItem.edit` (cancel, un-cancel, edit fields, delete), `workItem.reEstimate` (reporter or assignee),
 *   and `workItem.changeStatus`/`workItem.assign`/`workItem.tag` on an existing item (`actsOnWorkItem`).
 *   `workItem.tag` also takes the `project` shape, for tags given when creating an item.
 * - `workItemNote`: one note, its project and workspace, and its author, for `workItemNote.delete`.
 * - `dayPlan`: a day plan's owning user, for `dayPlan.own` (add, remove, reorder and edit entries
 *   in that plan) — the planner only.
 * - `blocker`: one blocker, its project and workspace, and who raised it, for `blocker.resolve`
 *   (raiser, leads, WS admins, Super Admin). `blocker.raise` uses the `project` shape instead
 *   (same as `workItem.create`): any project member can raise a blocker, so there's no raiser to check yet.
 * - `leaveSubject`: the user leave is being recorded or removed for, with that user's own active
 *   workspace and project ids (not the actor's), for `leave.recordFor`/`leave.removeFor` — themselves,
 *   a lead of one of their projects, a WS admin of one of their workspaces, or the Super Admin.
 * A resource of the wrong type for the action is denied.
 */
export type Resource =
  | { type: "org" }
  | { type: "workspace"; workspaceId: string }
  | { type: "user"; isSuperAdmin: boolean; workspaceRoles: Record<string, "admin" | "member"> }
  | { type: "workspaceMember"; workspaceId: string; role: "admin" | "member"; isSuperAdmin: boolean }
  | { type: "project"; projectId: string; workspaceId: string }
  | { type: "workItem"; projectId: string; workspaceId: string; reporterId: string; assigneeId: string | null }
  | { type: "workItemNote"; projectId: string; workspaceId: string; authorId: string }
  | { type: "dayPlan"; userId: string }
  | { type: "blocker"; projectId: string; workspaceId: string; raisedBy: string }
  | { type: "leaveSubject"; targetUserId: string; targetWorkspaceIds: string[]; targetProjectIds: string[] };

export function can(actor: Actor, action: Action, resource: Resource): boolean {
  // Every action so far is "yes" for the Super Admin. An action that is not (e.g. "plan a work item": own or unassigned only) must be checked above this line.
  if (actor.isSuperAdmin) return true;

  switch (action) {
    case "workspace.create":
    case "wsAdmin.manage":
    // Adding or removing a Super Admin (user's call, 2026-12-08): only a Super Admin, via the early return.
    case "superAdmin.manage":
      return false;
    case "workspace.view":
      return resource.type === "workspace" && Object.hasOwn(actor.workspaceRoles, resource.workspaceId);
    case "workspace.manage":
    case "user.create":
    case "project.manage":
    case "tag.manage":
    case "holiday.manage":
      return resource.type === "workspace" && actor.workspaceRoles[resource.workspaceId] === "admin";
    case "user.manage": {
      if (resource.type !== "user" || resource.isSuperAdmin) return false;
      const memberships = Object.entries(resource.workspaceRoles);
      // A user with no workspaces is no WS admin's to manage: only the Super Admin.
      return (
        memberships.length > 0 &&
        memberships.every(([wsId, role]) => role === "member" && actor.workspaceRoles[wsId] === "admin")
      );
    }
    case "user.removeFromWorkspace":
    // Only affects this one workspace, so (unlike `user.manage`) the target's other workspaces don't matter.
    // Promote: a WS admin may make a plain member of their own workspace an admin too. Turning an admin
    // back into a member stays the Super Admin's (`wsAdmin.manage`), as removing one does, so
    // workspace admins can't demote each other.
    case "workspaceMember.promote":
      return (
        resource.type === "workspaceMember" &&
        !resource.isSuperAdmin &&
        resource.role === "member" &&
        actor.workspaceRoles[resource.workspaceId] === "admin"
      );
    case "project.view":
    case "workItem.create":
    case "blocker.raise":
      return (
        resource.type === "project" &&
        (actor.workspaceRoles[resource.workspaceId] === "admin" || Object.hasOwn(actor.projectRoles, resource.projectId))
      );
    case "workItem.tag":
      // Tagging a new item (`project` shape) is open to any project member; an existing one follows
      // the same rule as changing its status (`workItem` shape).
      if (resource.type === "project") {
        return actor.workspaceRoles[resource.workspaceId] === "admin" || Object.hasOwn(actor.projectRoles, resource.projectId);
      }
      return actsOnWorkItem(actor, resource);
    case "workItem.changeStatus":
    case "workItem.assign":
      return actsOnWorkItem(actor, resource);
    case "workItem.edit":
      return (
        resource.type === "workItem" &&
        (actor.workspaceRoles[resource.workspaceId] === "admin" ||
          actor.projectRoles[resource.projectId] === "lead" ||
          (actor.projectRoles[resource.projectId] === "member" && resource.reporterId === actor.userId))
      );
    case "workItem.reEstimate":
      return (
        resource.type === "workItem" &&
        (actor.workspaceRoles[resource.workspaceId] === "admin" ||
          actor.projectRoles[resource.projectId] === "lead" ||
          (actor.projectRoles[resource.projectId] === "member" &&
            (resource.reporterId === actor.userId || resource.assigneeId === actor.userId)))
      );
    case "workItemNote.delete":
      return (
        resource.type === "workItemNote" &&
        (actor.workspaceRoles[resource.workspaceId] === "admin" ||
          actor.projectRoles[resource.projectId] === "lead" ||
          (actor.projectRoles[resource.projectId] === "member" && resource.authorId === actor.userId))
      );
    case "dayPlan.own":
      return resource.type === "dayPlan" && resource.userId === actor.userId;
    case "blocker.resolve":
      return (
        resource.type === "blocker" &&
        (actor.workspaceRoles[resource.workspaceId] === "admin" ||
          actor.projectRoles[resource.projectId] === "lead" ||
          resource.raisedBy === actor.userId)
      );
    case "leave.recordFor":
    case "leave.removeFor":
      return (
        resource.type === "leaveSubject" &&
        (resource.targetUserId === actor.userId ||
          resource.targetWorkspaceIds.some((id) => actor.workspaceRoles[id] === "admin") ||
          resource.targetProjectIds.some((id) => actor.projectRoles[id] === "lead"))
      );
  }
}

/**
 * Changing an existing item's status, assignee or tags (F2, user's call 2026-12-10): a WS admin, the
 * project's lead, or a project member who reported it or is its assignee, or any project member when
 * it is unassigned (so anyone can take it). Every member sees every item, but on someone else's they
 * may only comment and raise blockers.
 */
function actsOnWorkItem(actor: Actor, resource: Resource): boolean {
  if (resource.type !== "workItem") return false;
  if (actor.workspaceRoles[resource.workspaceId] === "admin") return true;
  const role = actor.projectRoles[resource.projectId];
  if (role === "lead") return true;
  return (
    role === "member" &&
    (resource.assigneeId === null || resource.reporterId === actor.userId || resource.assigneeId === actor.userId)
  );
}

/** Throws `NOT_FOUND`, not a forbidden error, so a resource outside the actor's scope does not leak its existence. */
export function assertCan(actor: Actor, action: Action, resource: Resource): void {
  if (!can(actor, action, resource)) throw new AppError("NOT_FOUND", "Not found");
}
