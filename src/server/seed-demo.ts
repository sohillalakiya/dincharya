import { and, eq, ne } from "drizzle-orm";
import { addProjectMember, addWorkspaceMember } from "./services/memberships";
import { createProject, archiveProject } from "./services/projects";
import { createWsAdmin } from "./services/users";
import { createWorkspace } from "./services/workspaces";
import { getWorkspaceBySlug } from "./queries/workspaces";
import { auth } from "./auth";
import type { createDb } from "./db";
import { organizations, projects, user } from "./db/schema";
import { AppError } from "./result";
import { loadActor, type Actor } from "./session";
import { seed } from "./seed";

type Db = ReturnType<typeof createDb>;

const DEMO_PASSWORD = "Demo-pass-123";
const ORG_NAME = "Demo Co";

const SUPER_ADMIN_EMAIL = "admin@demo.test";
const WENDY_EMAIL = "wsadmin@demo.test";
const LEO_EMAIL = "lead@demo.test";
const ASHA_EMAIL = "asha@demo.test";
const RAVI_EMAIL = "ravi@demo.test";
const NINA_EMAIL = "new@demo.test";

export interface SeedDemoResult {
  orgCreated: boolean;
  superAdminCreated: boolean;
  workspacesCreated: string[];
  usersCreated: string[];
}

/** Creates the workspace, or — on a duplicate slug (a second run) — looks up the existing one. */
async function ensureWorkspace(db: Db, actor: Actor, input: { name: string; slug: string }) {
  try {
    const ws = await createWorkspace(db, actor, input);
    return { ws, created: true };
  } catch (error) {
    if (error instanceof AppError && error.code === "CONFLICT") {
      return { ws: await getWorkspaceBySlug(db, actor, input.slug), created: false };
    }
    throw error;
  }
}

/** Creates a project, or — on a duplicate key in the workspace (a second run) — looks up the existing one. */
async function ensureProject(db: Db, actor: Actor, input: { workspaceId: string; name: string; key: string }) {
  try {
    const project = await createProject(db, actor, input);
    return { project, created: true };
  } catch (error) {
    if (error instanceof AppError && error.code === "CONFLICT") {
      const [existing] = await db
        .select()
        .from(projects)
        .where(and(eq(projects.workspaceId, input.workspaceId), eq(projects.key, input.key)));
      if (!existing) throw error;
      return { project: existing, created: false };
    }
    throw error;
  }
}

/**
 * A plain user with no workspace/project membership: just an account that can sign in. Mirrors
 * `seed()`/`createWsAdmin`'s own new-user branch (trusted server call, no `headers`, no Better-Auth
 * `role`), but checks by email first since `createUser` itself throws on a duplicate rather than
 * being a no-op.
 */
async function ensurePlainUser(
  db: Db,
  orgId: string,
  { email, name, mustChangePassword }: { email: string; name: string; mustChangePassword: boolean },
): Promise<{ userId: string; created: boolean }> {
  const normalizedEmail = email.toLowerCase();
  const [existing] = await db.select({ id: user.id }).from(user).where(eq(user.email, normalizedEmail));
  if (existing) return { userId: existing.id, created: false };

  const created = await auth.api.createUser({
    body: {
      email: normalizedEmail,
      password: DEMO_PASSWORD,
      name,
      data: { orgId, isSuperAdmin: false, mustChangePassword },
    },
  });
  return { userId: created.user.id, created: true };
}

/**
 * Loads the demo org, Super Admin, workspaces (Web Team, Ops), people, and projects from the sprint
 * README's demo-data table. Idempotent: running it twice on an empty database doesn't fail or
 * duplicate users, projects, or memberships. Project WEB (Web Team) has Leo as lead and Asha, Ravi,
 * Nina as members; project OPS (Ops) has Ravi as lead (so Ravi ends up in both workspaces); project
 * OLD (Web Team) is archived and has no members.
 */
export async function seedDemo(db: Db): Promise<SeedDemoResult> {
  const { orgCreated, superAdminCreated } = await seed(db, {
    orgName: ORG_NAME,
    superAdminEmail: SUPER_ADMIN_EMAIL,
    superAdminPassword: DEMO_PASSWORD,
  });

  const [demoOrg] = await db.select().from(organizations).limit(1);
  const [superAdmin] = await db.select().from(user).where(eq(user.email, SUPER_ADMIN_EMAIL));
  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const [webTeam, ops] = await Promise.all([
    ensureWorkspace(db, adminActor, { name: "Web Team", slug: "web-team" }),
    ensureWorkspace(db, adminActor, { name: "Ops", slug: "ops" }),
  ]);

  await createWsAdmin(db, adminActor, {
    workspaceId: webTeam.ws.id,
    name: "Wendy",
    email: WENDY_EMAIL,
    tempPassword: DEMO_PASSWORD,
  });

  const usersCreated: string[] = [];
  const [leo, asha, ravi, nina] = await Promise.all([
    ensurePlainUser(db, demoOrg.id, { email: LEO_EMAIL, name: "Leo", mustChangePassword: false }),
    ensurePlainUser(db, demoOrg.id, { email: ASHA_EMAIL, name: "Asha", mustChangePassword: false }),
    ensurePlainUser(db, demoOrg.id, { email: RAVI_EMAIL, name: "Ravi", mustChangePassword: false }),
    ensurePlainUser(db, demoOrg.id, { email: NINA_EMAIL, name: "Nina", mustChangePassword: true }),
  ]);
  for (const [email, { created }] of [
    [LEO_EMAIL, leo],
    [ASHA_EMAIL, asha],
    [RAVI_EMAIL, ravi],
    [NINA_EMAIL, nina],
  ] as const) {
    if (created) usersCreated.push(email);
  }

  await db.transaction((tx) => addWorkspaceMember(tx, { workspaceId: webTeam.ws.id, userId: nina.userId, role: "member" }));

  const [webProject, opsProject, oldProject] = await Promise.all([
    ensureProject(db, adminActor, { workspaceId: webTeam.ws.id, name: "Website", key: "WEB" }),
    ensureProject(db, adminActor, { workspaceId: ops.ws.id, name: "Operations", key: "OPS" }),
    ensureProject(db, adminActor, { workspaceId: webTeam.ws.id, name: "Old Project", key: "OLD" }),
  ]);

  await db.transaction(async (tx) => {
    await addProjectMember(tx, { projectId: webProject.project.id, userId: leo.userId, role: "lead" });
    await addProjectMember(tx, { projectId: webProject.project.id, userId: asha.userId, role: "member" });
    await addProjectMember(tx, { projectId: webProject.project.id, userId: ravi.userId, role: "member" });
    await addProjectMember(tx, { projectId: webProject.project.id, userId: nina.userId, role: "member" });
    await addProjectMember(tx, { projectId: opsProject.project.id, userId: ravi.userId, role: "lead" });
  });

  if (oldProject.project.archivedAt === null) {
    await archiveProject(db, adminActor, { projectId: oldProject.project.id });
  }

  // seed()/createWsAdmin both hardcode mustChangePassword: true for any user they create, which is
  // correct for real onboarding but wrong for the demo roster (only Nina should have to change hers).
  await db
    .update(user)
    .set({ mustChangePassword: false })
    .where(and(eq(user.orgId, demoOrg.id), ne(user.email, NINA_EMAIL)));

  return {
    orgCreated,
    superAdminCreated,
    workspacesCreated: [
      ...(webTeam.created ? ["web-team"] : []),
      ...(ops.created ? ["ops"] : []),
    ],
    usersCreated,
  };
}
