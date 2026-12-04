import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { listHolidays } from "@/server/queries/holidays";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { AddHolidayForm, HolidaysTable } from "./holidays-tab";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function HolidaysPage({ params }: { params: Promise<{ ws: string }> }) {
  const { ws } = await params;
  const actor = await requireActor();

  let workspace: Awaited<ReturnType<typeof getWorkspaceBySlug>>;
  let rows: Awaited<ReturnType<typeof listHolidays>>;
  try {
    workspace = await getWorkspaceBySlug(db, actor, ws);
    rows = await listHolidays(db, actor, workspace.id);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">Holidays</h1>
      <AddHolidayForm workspaceId={workspace.id} />
      <HolidaysTable holidays={rows} />
    </div>
  );
}
