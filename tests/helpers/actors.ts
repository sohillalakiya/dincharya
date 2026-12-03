import type { createDb } from "@/server/db";
import { type Actor, loadActor } from "@/server/session";

/** Loads the actor for a user so tests can call services as that user. Throws when the user cannot act. */
export async function actorFor(db: ReturnType<typeof createDb>, userId: string): Promise<Actor> {
  const actor = await loadActor(db, userId);
  if (!actor) throw new Error(`No actor for user ${userId} (missing or banned)`);
  return actor;
}
