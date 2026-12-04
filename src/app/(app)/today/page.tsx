import { TodaySections } from "@/components/today/today-sections";
import { db } from "@/server/db";
import { getTodayView } from "@/server/queries/today";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function TodayPage() {
  const actor = await requireActor();
  const view = await getTodayView(db, actor, new Date());

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">Today</h1>
      <TodaySections view={view} />
    </div>
  );
}
