import { AddLeaveForm, MyLeaveList } from "@/app/(app)/leave/leave-client";
import { db } from "@/server/db";
import { requireActor } from "@/server/session";
import { earliestOwnDate, listMyLeave } from "@/server/services/leave";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function LeavePage() {
  const actor = await requireActor();
  const [rows, removableFrom] = await Promise.all([listMyLeave(db, actor), earliestOwnDate(db, actor, new Date())]);

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">My leave</h1>
      <AddLeaveForm userId={actor.userId} />
      <MyLeaveList rows={rows} removableFrom={removableFrom} />
    </div>
  );
}
