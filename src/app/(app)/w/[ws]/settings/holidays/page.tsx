import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="flex flex-col gap-10">
      <section>
        <Card>
          <CardHeader>
            <CardTitle>
              <h2>Add holiday</h2>
            </CardTitle>
            <CardDescription>A day off for the whole workspace. Nobody is expected to plan or send an EOD on it.</CardDescription>
          </CardHeader>
          <CardContent>
            <AddHolidayForm workspaceId={workspace.id} />
          </CardContent>
        </Card>
      </section>
      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg leading-tight font-bold">Holidays</h2>
          {rows.length > 0 && (
            <p className="text-sm text-muted-foreground">
              {rows.length} {rows.length === 1 ? "holiday" : "holidays"}, by date.
            </p>
          )}
        </div>
        <HolidaysTable holidays={rows} />
      </section>
    </div>
  );
}
