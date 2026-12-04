import { randomUUID } from "node:crypto";
import type { createDb } from "@/server/db";
import {
  blockers,
  dayPlans,
  holidays,
  leaves,
  organizations,
  planEntries,
  projectMembers,
  projects,
  user,
  workItems,
  workspaceMembers,
  workspaces,
} from "@/server/db/schema";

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

export async function makeWorkItem(
  db: Db,
  values: Partial<typeof workItems.$inferInsert> & { orgId: string; projectId: string; reporterId: string },
) {
  const [item] = await db
    .insert(workItems)
    .values({
      number: Math.floor(Math.random() * 100_000) + 1,
      type: "task",
      title: "Test item",
      description: "Test description",
      priority: "medium",
      status: "open",
      estimateDays: 1,
      originalEstimateDays: values.estimateDays ?? 1,
      ...values,
    })
    .returning();
  return item;
}

export async function makeDayPlan(
  db: Db,
  values: Partial<typeof dayPlans.$inferInsert> & { orgId: string; userId: string; projectId: string; date: string },
) {
  const [plan] = await db
    .insert(dayPlans)
    .values({ noWork: false, ...values })
    .returning();
  return plan;
}

export async function makeLeave(
  db: Db,
  values: Partial<typeof leaves.$inferInsert> & { orgId: string; userId: string; date: string; part?: "full" | "am" | "pm" },
) {
  const [leave] = await db
    .insert(leaves)
    .values({ part: "full", ...values })
    .returning();
  return leave;
}

export async function makeHoliday(
  db: Db,
  values: Partial<typeof holidays.$inferInsert> & { orgId: string; workspaceId: string; date: string },
) {
  const [holiday] = await db
    .insert(holidays)
    .values({ name: "Test holiday", ...values })
    .returning();
  return holiday;
}

// `description` is added to the required intersection beyond the brief's literal snippet: it's
// `NOT NULL` with no DB default, so a `Partial<>` caller omitting it would fail the insert's own
// typing (caught by `pnpm typecheck`).
export async function makeBlocker(
  db: Db,
  values: Partial<typeof blockers.$inferInsert> & {
    orgId: string;
    workItemId: string;
    description: string;
    raisedBy: string;
    raisedAt: Date;
    raisedOn: string;
  },
) {
  const [b] = await db.insert(blockers).values(values).returning();
  return b;
}

export async function makeEntry(
  db: Db,
  values: Partial<typeof planEntries.$inferInsert> & { orgId: string; dayPlanId: string; workItemId: string; position: number },
) {
  const [entry] = await db
    .insert(planEntries)
    .values({ status: "planned", ...values })
    .returning();
  return entry;
}
