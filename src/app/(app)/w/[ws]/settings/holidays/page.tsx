import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { listHolidays } from "@/server/queries/holidays";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { RuledSection } from "@/components/register/ruled-section";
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

  // Adding a holiday is the tab's quick job, so its one-line form comes first; the register follows.
  return (
    <div className="flex flex-col gap-12">
      <RuledSection
        id="holidays-add"
        title="Add holiday"
        description="A day off for the whole workspace. Nobody is expected to plan or send an EOD on it."
      >
        <AddHolidayForm workspaceId={workspace.id} />
      </RuledSection>
      <RuledSection
        id="holidays-register"
        title="Holidays"
        description={rows.length > 0 ? `${rows.length} ${rows.length === 1 ? "holiday" : "holidays"}, by date.` : undefined}
      >
        <HolidaysTable holidays={rows} />
      </RuledSection>
    </div>
  );
}
