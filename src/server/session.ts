import { and, eq, isNull } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { type createDb, db } from "./db";
import { projectMembers, user, workspaceMembers } from "./db/schema";

export type Actor = {
  userId: string;
  orgId: string;
  isSuperAdmin: boolean;
  mustChangePassword: boolean;
  workspaceRoles: Record<string, "admin" | "member">;
  projectRoles: Record<string, "lead" | "member">;
};

/** The user with their active memberships (`removed_at` null). Null when the user is missing or banned. */
export async function loadActor(database: ReturnType<typeof createDb>, userId: string): Promise<Actor | null> {
  const [u] = await database.select().from(user).where(eq(user.id, userId));
  if (!u || u.banned) return null;

  const [wsRows, projectRows] = await Promise.all([
    database
      .select({ id: workspaceMembers.workspaceId, role: workspaceMembers.role })
      .from(workspaceMembers)
      .where(and(eq(workspaceMembers.userId, userId), isNull(workspaceMembers.removedAt))),
    database
      .select({ id: projectMembers.projectId, role: projectMembers.role })
      .from(projectMembers)
      .where(and(eq(projectMembers.userId, userId), isNull(projectMembers.removedAt))),
  ]);

  return {
    userId: u.id,
    orgId: u.orgId,
    isSuperAdmin: u.isSuperAdmin,
    mustChangePassword: u.mustChangePassword,
    workspaceRoles: Object.fromEntries(wsRows.map((r) => [r.id, r.role])),
    projectRoles: Object.fromEntries(projectRows.map((r) => [r.id, r.role])),
  };
}

/** The actor for the current request's session, or null. Never redirects. */
export async function getActor(): Promise<Actor | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  return session ? loadActor(db, session.user.id) : null;
}

/** For pages and layouts. Redirects to `/login` without a valid session and to `/change-password` while one is due. */
export async function requireActor(): Promise<Actor> {
  const actor = await getActor();
  if (!actor) redirect("/login");
  if (actor.mustChangePassword) redirect("/change-password");
  return actor;
}
