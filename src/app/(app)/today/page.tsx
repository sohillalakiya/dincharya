import { db } from "@/server/db";
import { listSwitcher } from "@/server/queries/switcher";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function TodayPage() {
  const actor = await requireActor();
  const switcher = await listSwitcher(db, actor);
  const hasAnyProject = switcher.some((ws) => ws.projects.length > 0);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">Today</h1>
      {!hasAnyProject && <p className="mt-4 text-muted-foreground">You have not been added to any project yet.</p>}
    </div>
  );
}
