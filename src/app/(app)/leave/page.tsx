import { AddLeaveForm, MyLeaveList } from "@/app/(app)/leave/leave-client";
import { RuledSection } from "@/components/register/ruled-section";
import { BackButton } from "@/components/back-button";
import { PageContainer } from "@/components/page-header";
import { db } from "@/server/db";
import { requireActor } from "@/server/session";
import { earliestOwnDate, listMyLeave } from "@/server/services/leave";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function LeavePage() {
  const actor = await requireActor();
  const [rows, removableFrom] = await Promise.all([listMyLeave(db, actor), earliestOwnDate(db, actor, new Date())]);

  // The same pattern as the settings tabs: a ruled one-line form to add leave, then the register of
  // recorded leave, no cards.
  return (
    <PageContainer className="max-w-3xl space-y-8">
      <header className="flex flex-col gap-1.5">
        <BackButton fallback="/today" className="mb-1.5" />
        <h1 className="text-3xl font-extrabold tracking-[-0.015em]">My leave</h1>
        <p className="text-sm text-muted-foreground">
          Full-day leave excuses you from that day&apos;s plan and EOD checks; half-day leave still counts as a working day.
        </p>
      </header>

      <div className="flex flex-col gap-12">
        <RuledSection id="leave-add" title="Add leave" description="A full day, or the morning or afternoon only.">
          <AddLeaveForm userId={actor.userId} />
        </RuledSection>

        <RuledSection id="leave-recorded" title="Recorded leave" description="Latest first. Leave from today onward can be removed.">
          <MyLeaveList rows={rows} removableFrom={removableFrom} />
        </RuledSection>
      </div>
    </PageContainer>
  );
}
