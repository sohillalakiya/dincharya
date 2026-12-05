import { AddLeaveForm, MyLeaveList } from "@/app/(app)/leave/leave-client";
import { PageContainer, PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/server/db";
import { requireActor } from "@/server/session";
import { earliestOwnDate, listMyLeave } from "@/server/services/leave";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function LeavePage() {
  const actor = await requireActor();
  const [rows, removableFrom] = await Promise.all([listMyLeave(db, actor), earliestOwnDate(db, actor, new Date())]);

  return (
    <PageContainer className="max-w-3xl">
      <PageHeader
        title="My leave"
        description="Full-day leave excuses you from that day's plan and EOD checks; half-day leave still counts as a working day."
      />

      <div className="flex flex-col gap-10">
        <Card>
          <CardHeader>
            <CardTitle>Add leave</CardTitle>
            <CardDescription>A full day, or the morning or afternoon only.</CardDescription>
          </CardHeader>
          <CardContent>
            <AddLeaveForm userId={actor.userId} />
          </CardContent>
        </Card>

        <section className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg leading-tight font-bold">Recorded leave</h2>
            <p className="text-sm text-muted-foreground">Latest first. Leave from today onward can be removed.</p>
          </div>
          <MyLeaveList rows={rows} removableFrom={removableFrom} />
        </section>
      </div>
    </PageContainer>
  );
}
