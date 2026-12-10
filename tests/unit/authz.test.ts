import { describe, expect, test } from "vitest";
import { type Action, assertCan, can, type Resource } from "@/server/authz";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

// Actors. Workspace ids are "A" and "B".
function actor(overrides: Partial<Actor>): Actor {
  return {
    userId: "u",
    orgId: "org",
    isSuperAdmin: false,
    mustChangePassword: false,
    workspaceRoles: {},
    projectRoles: {},
    ...overrides,
  };
}
const superAdmin = actor({ userId: "super", isSuperAdmin: true });
const adminOfA = actor({ userId: "admin-a", workspaceRoles: { A: "admin" } });
const memberOfAActor = actor({ userId: "member-a", workspaceRoles: { A: "member" } });

// Resources.
const org: Resource = { type: "org" };
const wsA: Resource = { type: "workspace", workspaceId: "A" };
const wsB: Resource = { type: "workspace", workspaceId: "B" };
const memberOfA: Resource = { type: "user", isSuperAdmin: false, workspaceRoles: { A: "member" } };
const memberOfAAndB: Resource = { type: "user", isSuperAdmin: false, workspaceRoles: { A: "member", B: "member" } };
// Each denied target below fails exactly one user.manage condition, so every condition is tested on its own.
const otherAdminOfA: Resource = { type: "user", isSuperAdmin: false, workspaceRoles: { A: "admin" } };
const superAdminInA: Resource = { type: "user", isSuperAdmin: true, workspaceRoles: { A: "member" } };
const noWorkspaces: Resource = { type: "user", isSuperAdmin: false, workspaceRoles: {} };
// user.removeFromWorkspace targets: the target's membership in one workspace only.
const memberInA: Resource = { type: "workspaceMember", workspaceId: "A", role: "member", isSuperAdmin: false };
const memberInB: Resource = { type: "workspaceMember", workspaceId: "B", role: "member", isSuperAdmin: false };
const adminInA: Resource = { type: "workspaceMember", workspaceId: "A", role: "admin", isSuperAdmin: false };
const superAdminMemberInA: Resource = { type: "workspaceMember", workspaceId: "A", role: "member", isSuperAdmin: true };
// project.view targets: a project in workspace A or B.
const projectInA: Resource = { type: "project", projectId: "P1", workspaceId: "A" };
const projectInB: Resource = { type: "project", projectId: "P2", workspaceId: "B" };
const projectMemberOfP1 = actor({ userId: "pm", workspaceRoles: { A: "member" }, projectRoles: { P1: "member" } });
const projectLeadOfP1 = actor({ userId: "pl", workspaceRoles: { A: "member" }, projectRoles: { P1: "lead" } });
// workItem.create targets: a different project (P3) in the same workspace A, and a WS admin of B.
const projectMemberOfP3 = actor({ userId: "pm3", workspaceRoles: { A: "member" }, projectRoles: { P3: "member" } });
const adminOfB = actor({ userId: "admin-b", workspaceRoles: { B: "admin" } });
// workItem.edit targets: an item in project P1 (workspace A), reported by someone other than the
// actor, and one reported by `projectMemberOfP1` itself ("pm").
const workItemP1OtherReporter: Resource = { type: "workItem", projectId: "P1", workspaceId: "A", reporterId: "someone-else", assigneeId: null };
const workItemP1SelfReporter: Resource = { type: "workItem", projectId: "P1", workspaceId: "A", reporterId: "pm", assigneeId: null };
// workItem.reEstimate targets: a member who is neither reporter nor assignee, and one who is the assignee only.
const workItemP1SelfAssignee: Resource = { type: "workItem", projectId: "P1", workspaceId: "A", reporterId: "someone-else", assigneeId: "pm" };
// F2 (user's call, 2026-12-10): an item reported by and assigned to other people, which a plain member may see but not change.
const workItemP1Others: Resource = { type: "workItem", projectId: "P1", workspaceId: "A", reporterId: "someone-else", assigneeId: "another" };
// workItemNote.delete targets: a note authored by `projectMemberOfP1` ("pm") and one authored by someone else.
const noteP1SelfAuthor: Resource = { type: "workItemNote", projectId: "P1", workspaceId: "A", authorId: "pm" };
const noteP1OtherAuthor: Resource = { type: "workItemNote", projectId: "P1", workspaceId: "A", authorId: "someone-else" };
// dayPlan.own targets: the planner's own day plan ("pm") vs. someone else's.
const dayPlanOwnedByPm: Resource = { type: "dayPlan", userId: "pm" };
const dayPlanOwnedByOther: Resource = { type: "dayPlan", userId: "someone-else" };
// blocker.resolve targets: a blocker in project P1 raised by `projectMemberOfP1` ("pm") and one raised by someone else.
const blockerP1SelfRaised: Resource = { type: "blocker", projectId: "P1", workspaceId: "A", raisedBy: "pm" };
const blockerP1OtherRaised: Resource = { type: "blocker", projectId: "P1", workspaceId: "A", raisedBy: "someone-else" };
// leave.recordFor/leave.removeFor targets: the actor themselves ("pm"), someone else who shares
// project P1, someone else who shares only workspace A, and someone else who shares neither.
const leaveSubjectSelf: Resource = { type: "leaveSubject", targetUserId: "pm", targetWorkspaceIds: [], targetProjectIds: [] };
const leaveSubjectP1Member: Resource = {
  type: "leaveSubject",
  targetUserId: "someone-else",
  targetWorkspaceIds: [],
  targetProjectIds: ["P1"],
};
const leaveSubjectWsAMember: Resource = {
  type: "leaveSubject",
  targetUserId: "someone-else",
  targetWorkspaceIds: ["A"],
  targetProjectIds: [],
};
const leaveSubjectOutside: Resource = {
  type: "leaveSubject",
  targetUserId: "someone-else",
  targetWorkspaceIds: ["B"],
  targetProjectIds: ["P3"],
};

// The permission matrix from docs/architecture/auth-permissions.md. Every later sprint adds rows here.
const rows: Array<[name: string, actor: Actor, action: Action, resource: Resource, expected: boolean]> = [
  ["Super Admin",   superAdmin,     "workspace.create", org,           true],
  ["WS admin of A", adminOfA,       "workspace.create", org,           false],
  ["Super Admin",   superAdmin,     "superAdmin.manage", org,          true],
  ["WS admin of A", adminOfA,       "superAdmin.manage", org,          false],
  ["Member of A",   memberOfAActor, "superAdmin.manage", org,          false],
  ["Lead of P1",    projectLeadOfP1, "superAdmin.manage", org,         false],
  ["WS admin of A", adminOfA,       "workspace.view",    wsA,           true],
  ["WS admin of A", adminOfA,       "workspace.view",    wsB,           false],
  ["WS admin of A", adminOfA,       "workspace.manage", wsA,           true],
  ["WS admin of A", adminOfA,       "workspace.manage", wsB,           false],
  ["Member of A",   memberOfAActor, "workspace.manage", wsA,           false],
  ["WS admin of A", adminOfA,       "user.manage",      memberOfA,     true],
  ["WS admin of A", adminOfA,       "user.manage",      memberOfAAndB, false],
  ["WS admin of A", adminOfA,       "user.manage",      otherAdminOfA, false],
  ["WS admin of A", adminOfA,       "user.manage",      superAdminInA, false],
  ["WS admin of A", adminOfA,       "user.manage",      noWorkspaces,  false],
  ["Super Admin",   superAdmin,     "user.create",      wsA,           true],
  ["WS admin of A", adminOfA,       "user.create",      wsA,           true],
  ["WS admin of A", adminOfA,       "user.create",      wsB,           false],
  ["Member of A",   memberOfAActor, "user.create",      wsA,           false],
  ["Super Admin",   superAdmin,     "user.removeFromWorkspace", adminInA,            true],
  ["WS admin of A", adminOfA,       "user.removeFromWorkspace", memberInA,           true],
  ["WS admin of A", adminOfA,       "user.removeFromWorkspace", memberInB,           false],
  ["WS admin of A", adminOfA,       "user.removeFromWorkspace", adminInA,            false],
  ["WS admin of A", adminOfA,       "user.removeFromWorkspace", superAdminMemberInA, false],
  ["Member of A",   memberOfAActor, "user.removeFromWorkspace", memberInA,           false],
  ["Super Admin",   superAdmin,     "workspaceMember.promote", memberInA,            true],
  ["WS admin of A", adminOfA,       "workspaceMember.promote", memberInA,            true],
  ["WS admin of A", adminOfA,       "workspaceMember.promote", memberInB,            false],
  ["WS admin of A", adminOfA,       "workspaceMember.promote", adminInA,             false],
  ["WS admin of A", adminOfA,       "workspaceMember.promote", superAdminMemberInA,  false],
  ["Member of A",   memberOfAActor, "workspaceMember.promote", memberInA,            false],
  ["Super Admin",   superAdmin,     "project.manage",   wsA,           true],
  ["WS admin of A", adminOfA,       "project.manage",   wsA,           true],
  ["WS admin of A", adminOfA,       "project.manage",   wsB,           false],
  ["Member of A",   memberOfAActor, "project.manage",   wsA,           false],
  ["Project member", projectMemberOfP1, "project.manage", wsA,         false],
  ["Super Admin",   superAdmin,     "tag.manage",   wsA,           true],
  ["WS admin of A", adminOfA,       "tag.manage",   wsA,           true],
  ["WS admin of A", adminOfA,       "tag.manage",   wsB,           false],
  ["Member of A",   memberOfAActor, "tag.manage",   wsA,           false],
  ["Project lead",  projectLeadOfP1, "tag.manage",  wsA,           false],
  ["Super Admin",   superAdmin,     "project.view",     projectInB,    true],
  ["WS admin of A", adminOfA,       "project.view",     projectInA,    true],
  ["WS admin of A", adminOfA,       "project.view",     projectInB,    false],
  ["Project member", projectMemberOfP1, "project.view", projectInA,    true],
  ["Project lead",  projectLeadOfP1, "project.view",    projectInA,    true],
  ["Project member", projectMemberOfP1, "project.view", projectInB,    false],
  ["Member of A",   memberOfAActor, "project.view",     projectInA,    false],
  ["Project member", projectMemberOfP1, "project.view", wsA,           false],
  ["Super Admin",   superAdmin,     "workItem.create",  projectInA,    true],
  ["WS admin of A", adminOfA,       "workItem.create",  projectInA,    true],
  ["Project lead",  projectLeadOfP1, "workItem.create", projectInA,    true],
  ["Project member", projectMemberOfP1, "workItem.create", projectInA, true],
  ["Member of other project in A", projectMemberOfP3, "workItem.create", projectInA, false],
  ["WS admin of B", adminOfB,       "workItem.create",  projectInA,    false],
  ["Super Admin", superAdmin, "workItem.changeStatus", workItemP1Others, true],
  ["WS admin of A", adminOfA, "workItem.changeStatus", workItemP1Others, true],
  ["Project lead", projectLeadOfP1, "workItem.changeStatus", workItemP1Others, true],
  ["Member who is the reporter", projectMemberOfP1, "workItem.changeStatus", workItemP1SelfReporter, true],
  ["Member who is the assignee", projectMemberOfP1, "workItem.changeStatus", workItemP1SelfAssignee, true],
  ["Member, unassigned item", projectMemberOfP1, "workItem.changeStatus", workItemP1OtherReporter, true],
  ["Member, someone else's item", projectMemberOfP1, "workItem.changeStatus", workItemP1Others, false],
  ["Member of other project in A", projectMemberOfP3, "workItem.changeStatus", workItemP1OtherReporter, false],
  ["workItem.changeStatus with a project resource", projectMemberOfP1, "workItem.changeStatus", projectInA, false],
  ["Super Admin", superAdmin, "workItem.assign", workItemP1Others, true],
  ["WS admin of A", adminOfA, "workItem.assign", workItemP1Others, true],
  ["Project lead", projectLeadOfP1, "workItem.assign", workItemP1Others, true],
  ["Member who is the reporter", projectMemberOfP1, "workItem.assign", workItemP1SelfReporter, true],
  ["Member who is the assignee", projectMemberOfP1, "workItem.assign", workItemP1SelfAssignee, true],
  ["Member, unassigned item", projectMemberOfP1, "workItem.assign", workItemP1OtherReporter, true],
  ["Member, someone else's item", projectMemberOfP1, "workItem.assign", workItemP1Others, false],
  ["Member of other project in A", projectMemberOfP3, "workItem.assign", workItemP1OtherReporter, false],
  ["workItem.assign with a project resource", projectMemberOfP1, "workItem.assign", projectInA, false],
  ["Super Admin",   superAdmin,     "workItem.tag",  projectInA,    true],
  ["WS admin of A", adminOfA,       "workItem.tag",  projectInA,    true],
  ["Project lead",  projectLeadOfP1, "workItem.tag", projectInA,    true],
  ["Project member", projectMemberOfP1, "workItem.tag", projectInA, true],
  ["Member of other project in A", projectMemberOfP3, "workItem.tag", projectInA, false],
  ["WS admin of B", adminOfB,       "workItem.tag",  projectInA,    false],
  ["Lead tags an existing item", projectLeadOfP1, "workItem.tag", workItemP1Others, true],
  ["Member tags an item they're assigned", projectMemberOfP1, "workItem.tag", workItemP1SelfAssignee, true],
  ["Member tags an unassigned item", projectMemberOfP1, "workItem.tag", workItemP1OtherReporter, true],
  ["Member tags someone else's item", projectMemberOfP1, "workItem.tag", workItemP1Others, false],
  ["Super Admin",   superAdmin,     "workItem.edit",    workItemP1OtherReporter, true],
  ["WS admin of A", adminOfA,       "workItem.edit",    workItemP1OtherReporter, true],
  ["Project lead (not reporter)", projectLeadOfP1, "workItem.edit", workItemP1OtherReporter, true],
  ["Member who is the reporter", projectMemberOfP1, "workItem.edit", workItemP1SelfReporter, true],
  ["Member who is not the reporter", projectMemberOfP1, "workItem.edit", workItemP1OtherReporter, false],
  ["Super Admin", superAdmin, "workItem.reEstimate", workItemP1OtherReporter, true],
  ["WS admin of A", adminOfA, "workItem.reEstimate", workItemP1OtherReporter, true],
  ["Project lead", projectLeadOfP1, "workItem.reEstimate", workItemP1OtherReporter, true],
  ["Member who is the reporter", projectMemberOfP1, "workItem.reEstimate", workItemP1SelfReporter, true],
  ["Member who is the assignee (not reporter)", projectMemberOfP1, "workItem.reEstimate", workItemP1SelfAssignee, true],
  ["Member who is neither", projectMemberOfP1, "workItem.reEstimate", workItemP1OtherReporter, false],
  ["Super Admin", superAdmin, "workItemNote.delete", noteP1OtherAuthor, true],
  ["WS admin of A", adminOfA, "workItemNote.delete", noteP1OtherAuthor, true],
  ["Project lead", projectLeadOfP1, "workItemNote.delete", noteP1OtherAuthor, true],
  ["Note's author as a plain member", projectMemberOfP1, "workItemNote.delete", noteP1SelfAuthor, true],
  ["A different member", projectMemberOfP1, "workItemNote.delete", noteP1OtherAuthor, false],
  ["Super Admin", superAdmin, "dayPlan.own", dayPlanOwnedByOther, true],
  ["Planner on their own plan", projectMemberOfP1, "dayPlan.own", dayPlanOwnedByPm, true],
  ["Planner on someone else's plan", projectMemberOfP1, "dayPlan.own", dayPlanOwnedByOther, false],
  ["Super Admin", superAdmin, "blocker.raise", projectInA, true],
  ["WS admin of A", adminOfA, "blocker.raise", projectInA, true],
  ["Project lead", projectLeadOfP1, "blocker.raise", projectInA, true],
  ["Project member", projectMemberOfP1, "blocker.raise", projectInA, true],
  ["Member of other project in A", projectMemberOfP3, "blocker.raise", projectInA, false],
  ["WS admin of B", adminOfB, "blocker.raise", projectInA, false],
  ["Super Admin", superAdmin, "blocker.resolve", blockerP1OtherRaised, true],
  ["WS admin of A", adminOfA, "blocker.resolve", blockerP1OtherRaised, true],
  ["Project lead", projectLeadOfP1, "blocker.resolve", blockerP1OtherRaised, true],
  ["The raiser as a plain member", projectMemberOfP1, "blocker.resolve", blockerP1SelfRaised, true],
  ["A different member who didn't raise it", projectMemberOfP1, "blocker.resolve", blockerP1OtherRaised, false],
  ["Super Admin", superAdmin, "leave.recordFor", leaveSubjectOutside, true],
  ["WS admin of A", adminOfA, "leave.recordFor", leaveSubjectWsAMember, true],
  ["WS admin of A", adminOfA, "leave.recordFor", leaveSubjectOutside, false],
  ["Project lead", projectLeadOfP1, "leave.recordFor", leaveSubjectP1Member, true],
  ["Project lead", projectLeadOfP1, "leave.recordFor", leaveSubjectOutside, false],
  ["Member recording their own leave", projectMemberOfP1, "leave.recordFor", leaveSubjectSelf, true],
  ["Member recording a fellow member's leave", projectMemberOfP1, "leave.recordFor", leaveSubjectP1Member, false],
  ["Super Admin", superAdmin, "leave.removeFor", leaveSubjectOutside, true],
  ["WS admin of A", adminOfA, "leave.removeFor", leaveSubjectWsAMember, true],
  ["Project lead", projectLeadOfP1, "leave.removeFor", leaveSubjectP1Member, true],
  ["Member removing their own leave", projectMemberOfP1, "leave.removeFor", leaveSubjectSelf, true],
  ["Member removing a fellow member's leave", projectMemberOfP1, "leave.removeFor", leaveSubjectP1Member, false],
  ["Super Admin", superAdmin, "holiday.manage", wsA, true],
  ["WS admin of A", adminOfA, "holiday.manage", wsA, true],
  ["WS admin of A", adminOfA, "holiday.manage", wsB, false],
  ["Member of A", memberOfAActor, "holiday.manage", wsA, false],
  ["Project lead", projectLeadOfP1, "holiday.manage", wsA, false],
];

describe("can", () => {
  for (const [name, a, action, resource, expected] of rows) {
    test(`${name} ${expected ? "can" : "cannot"} ${action} ${JSON.stringify(resource)}`, () => {
      expect(can(a, action, resource)).toBe(expected);
    });
  }
});

describe("assertCan", () => {
  test("throws NOT_FOUND when denied, returns when allowed", () => {
    expect(() => assertCan(adminOfA, "workspace.manage", wsB)).toThrow(AppError);
    expect(() => assertCan(adminOfA, "workspace.manage", wsB)).toThrow(expect.objectContaining({ code: "NOT_FOUND" }));
    expect(() => assertCan(adminOfA, "workspace.manage", wsA)).not.toThrow();
  });
});
