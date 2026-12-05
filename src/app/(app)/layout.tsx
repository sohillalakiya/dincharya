import { AppHeader } from "@/components/app-header";
import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { user } from "@/server/db/schema";
import { listSwitcher } from "@/server/queries/switcher";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this subtree can't be prerendered.
export const instant = false;

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const actor = await requireActor();
  const [switcher, [profile]] = await Promise.all([
    listSwitcher(db, actor),
    db.select({ name: user.name, email: user.email }).from(user).where(eq(user.id, actor.userId)),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader
        switcher={switcher}
        user={{ name: profile?.name ?? "", email: profile?.email ?? "", isSuperAdmin: actor.isSuperAdmin }}
      />
      <main className="flex-1">{children}</main>
    </div>
  );
}
