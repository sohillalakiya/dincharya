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

      <Card>
        <CardHeader>
          <CardTitle>Add leave</CardTitle>
          <CardDescription>A full day, or the morning or afternoon only.</CardDescription>
        </CardHeader>
        <CardContent>
          <AddLeaveForm userId={actor.userId} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recorded leave</CardTitle>
          <CardDescription>Latest first. Leave from today onward can be removed.</CardDescription>
        </CardHeader>
        <CardContent>
          <MyLeaveList rows={rows} removableFrom={removableFrom} />
        </CardContent>
      </Card>
    </PageContainer>
  );
}
