import { describe, expect, test } from "vitest";
import type { Actor } from "@/server/session";
import { canDeleteWorkItem, resolvableBlockerIds, workItemPermissions } from "@/server/work-item-permissions";

function actor(overrides: Partial<Actor>): Actor {
  return {
    userId: "u",
    orgId: "org",
    isSuperAdmin: false,
    mustChangePassword: false,
    workspaceRoles: { W: "member" },
    projectRoles: {},
    ...overrides,
  };
}

const project = { id: "P", workspaceId: "W" };
const item = {
  reporterId: "reporter",
  assigneeId: "assignee",
  notes: [
    { id: "n-reporter", kind: "comment", authorId: "reporter" },
    { id: "n-other", kind: "progress", authorId: "someone" },
    // Permanent history: never deletable, even by its author or a lead.
    { id: "n-overrun", kind: "overrun", authorId: "reporter" },
    { id: "n-reestimate", kind: "re_estimate", authorId: "reporter" },
  ],
  blockers: [
    { id: "b-reporter", raisedBy: "reporter" },
    { id: "b-other", raisedBy: "someone" },
  ],
};

describe("workItemPermissions", () => {
  test("a plain project member who neither reported nor is assigned may do none of the gated actions", () => {
    const p = workItemPermissions(actor({ userId: "bystander", projectRoles: { P: "member" } }), project, item);
    expect(p).toEqual({
      edit: false,
      delete: false,
      reEstimate: false,
      changeStatus: false,
      assign: false,
      tag: false,
      deletableNoteIds: [],
      resolvableBlockerIds: [],
    });
  });

  test("the reporter may edit and re-estimate, and delete and resolve only their own notes and blockers", () => {
    const p = workItemPermissions(actor({ userId: "reporter", projectRoles: { P: "member" } }), project, item);
    expect(p).toEqual({
      edit: true,
      delete: true,
      reEstimate: true,
      changeStatus: true,
      assign: true,
      tag: true,
      deletableNoteIds: ["n-reporter"],
      resolvableBlockerIds: ["b-reporter"],
    });
  });

  test("the assignee may re-estimate, change status, reassign and tag, but not edit", () => {
    const p = workItemPermissions(actor({ userId: "assignee", projectRoles: { P: "member" } }), project, item);
    expect(p.edit).toBe(false);
    expect(p).toMatchObject({ reEstimate: true, changeStatus: true, assign: true, tag: true });
  });

  test("any project member may change status, assign and tag an unassigned item, but not edit it (F2)", () => {
    const p = workItemPermissions(actor({ userId: "bystander", projectRoles: { P: "member" } }), project, { ...item, assigneeId: null });
    expect(p).toMatchObject({ edit: false, reEstimate: false, changeStatus: true, assign: true, tag: true });
  });

  test("a lead, a WS admin and the Super Admin may do everything", () => {
    for (const a of [
      actor({ userId: "lead", projectRoles: { P: "lead" } }),
      actor({ userId: "admin", workspaceRoles: { W: "admin" } }),
      actor({ userId: "super", isSuperAdmin: true, workspaceRoles: {} }),
    ]) {
      expect(workItemPermissions(a, project, item)).toEqual({
        edit: true,
        delete: true,
        reEstimate: true,
        changeStatus: true,
        assign: true,
        tag: true,
        deletableNoteIds: ["n-reporter", "n-other"],
        resolvableBlockerIds: ["b-reporter", "b-other"],
      });
    }
  });
});

describe("canDeleteWorkItem", () => {
  test("the reporter, a lead, a WS admin and the Super Admin may delete; the assignee and other members may not", () => {
    const allowed = [
      actor({ userId: "reporter", projectRoles: { P: "member" } }),
      actor({ userId: "lead", projectRoles: { P: "lead" } }),
      actor({ userId: "admin", workspaceRoles: { W: "admin" } }),
      actor({ userId: "super", isSuperAdmin: true, workspaceRoles: {} }),
    ];
    for (const a of allowed) expect(canDeleteWorkItem(a, project, item)).toBe(true);

    const denied = [
      actor({ userId: "assignee", projectRoles: { P: "member" } }),
      actor({ userId: "bystander", projectRoles: { P: "member" } }),
      // A lead of another project only.
      actor({ userId: "lead-elsewhere", projectRoles: { Q: "lead" } }),
    ];
    for (const a of denied) expect(canDeleteWorkItem(a, project, item)).toBe(false);
  });
});

describe("resolvableBlockerIds", () => {
  test("a member may resolve only the blockers they raised; a lead may resolve all", () => {
    const member = actor({ userId: "reporter", projectRoles: { P: "member" } });
    const lead = actor({ userId: "lead", projectRoles: { P: "lead" } });
    expect(resolvableBlockerIds(member, project, item.blockers)).toEqual(["b-reporter"]);
    expect(resolvableBlockerIds(lead, project, item.blockers)).toEqual(["b-reporter", "b-other"]);
  });
});
