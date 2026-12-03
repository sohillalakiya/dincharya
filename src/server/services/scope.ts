import { and, eq } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/** `NOT_FOUND` unless the workspace is in the actor's org (the Super Admin's `can()` passes any id). */
export async function assertWorkspaceInOrg(db: Db, actor: Actor, workspaceId: string): Promise<void> {
  const [ws] = await db
    .select({ id: workspaces.id })
    .from(workspaces)
    .where(and(eq(workspaces.id, workspaceId), eq(workspaces.orgId, actor.orgId)));
  if (!ws) throw new AppError("NOT_FOUND", "Not found");
}
