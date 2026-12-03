import { and, asc, eq } from "drizzle-orm";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/**
 * The workspace for the slug, scoped to the actor's org. Throws `NOT_FOUND` both when no such
 * workspace exists in the org and when it exists but is not visible to the actor (`workspace.view`),
 * so a workspace outside the actor's scope never leaks its existence.
 */
export async function getWorkspaceBySlug(db: Db, actor: Actor, slug: string) {
  const [ws] = await db
    .select()
    .from(workspaces)
    .where(and(eq(workspaces.orgId, actor.orgId), eq(workspaces.slug, slug)));
  if (!ws) throw new AppError("NOT_FOUND", "Not found");

  assertCan(actor, "workspace.view", { type: "workspace", workspaceId: ws.id });
  return ws;
}

/** Every workspace in the actor's org, for the Super-Admin `/admin` workspace list. */
export async function listWorkspaces(db: Db, actor: Actor) {
  return db.select().from(workspaces).where(eq(workspaces.orgId, actor.orgId)).orderBy(asc(workspaces.name));
}
