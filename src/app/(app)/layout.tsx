import { AppHeader } from "@/components/app-header";
import { db } from "@/server/db";
import { listSwitcher } from "@/server/queries/switcher";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this subtree can't be prerendered.
export const instant = false;

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const actor = await requireActor();
  const switcher = await listSwitcher(db, actor);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader switcher={switcher} isSuperAdmin={actor.isSuperAdmin} />
      <main className="flex-1">{children}</main>
    </div>
  );
}
