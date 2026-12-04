import { db } from "@/server/db";
import { listNotifications } from "@/server/queries/notifications";
import { getActor } from "@/server/session";

/**
 * The bell's polling endpoint: the logged-in user's unread count and latest 20 notifications.
 * Reading the session (request headers) makes this handler dynamic on every request; with Cache
 * Components on, no `dynamic` segment config is needed (or allowed).
 */
export async function GET(): Promise<Response> {
  const actor = await getActor();
  if (!actor) return Response.json({ code: "UNAUTHENTICATED", message: "Not logged in" }, { status: 401 });

  const list = await listNotifications(db, actor.userId);
  return Response.json(list, { headers: { "Cache-Control": "no-store" } });
}
