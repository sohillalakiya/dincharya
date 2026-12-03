import { randomUUID } from "node:crypto";
import type { createDb } from "@/server/db";
import { organizations, projectMembers, projects, user, workspaceMembers, workspaces } from "@/server/db/schema";

type Db = ReturnType<typeof createDb>;

export async function makeOrg(db: Db, overrides: Partial<typeof organizations.$inferInsert> = {}) {
  const [org] = await db
    .insert(organizations)
    .values({ name: `org-${randomUUID()}`, ...overrides })
    .returning();
  return org;
}

export async function makeUser(db: Db, values: Partial<typeof user.$inferInsert> & { orgId: string }) {
  const id = randomUUID();
  const [u] = await db
    .insert(user)
    .values({ id, name: "Test User", email: `${id}@example.com`, ...values })
    .returning();
  return u;
}

export async function makeWorkspace(db: Db, values: Partial<typeof workspaces.$inferInsert> & { orgId: string }) {
  const [ws] = await db
    .insert(workspaces)
    .values({
      name: "Web Team",
      slug: `ws-${randomUUID().slice(0, 8)}`,
      timezone: "Asia/Kolkata",
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      eodDueTime: "19:00",
      ...values,
    })
    .returning();
  return ws;
}

export async function makeProject(
  db: Db,
  values: Partial<typeof projects.$inferInsert> & { orgId: string; workspaceId: string },
) {
  const key = Array.from({ length: 6 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("");
  const [p] = await db
    .insert(projects)
    .values({ name: "Website", key, ...values })
    .returning();
  return p;
}

type MemberValues = { orgId: string; userId: string; joinedAt?: Date; removedAt?: Date | null } & (
  | { workspaceId: string; role?: "admin" | "member" }
  | { projectId: string; role?: "lead" | "member" }
);

/** Adds a workspace member when given `workspaceId`, a project member when given `projectId`. */
export async function makeMember(db: Db, values: MemberValues) {
  if ("workspaceId" in values) {
    const [m] = await db
      .insert(workspaceMembers)
      .values({ role: "member", joinedAt: new Date(), ...values })
      .returning();
    return m;
  }
  const [m] = await db
    .insert(projectMembers)
    .values({ role: "member", joinedAt: new Date(), ...values })
    .returning();
  return m;
}
