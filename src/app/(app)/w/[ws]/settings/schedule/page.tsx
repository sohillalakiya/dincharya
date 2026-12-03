import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { ScheduleForm } from "./form";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function SchedulePage({ params }: { params: Promise<{ ws: string }> }) {
  const { ws } = await params;
  const actor = await requireActor();

  let workspace: Awaited<ReturnType<typeof getWorkspaceBySlug>>;
  try {
    workspace = await getWorkspaceBySlug(db, actor, ws);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">Schedule</h1>
      <div className="mt-4">
        <ScheduleForm workspace={workspace} />
      </div>
    </div>
  );
}
