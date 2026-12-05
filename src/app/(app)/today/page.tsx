import { PageContainer, PageHeader } from "@/components/page-header";
import { TodaySections } from "@/components/today/today-sections";
import { db } from "@/server/db";
import { getTodayView } from "@/server/queries/today";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function TodayPage() {
  const actor = await requireActor();
  const now = new Date();
  const view = await getTodayView(db, actor, now);

  return (
    <PageContainer>
      <PageHeader
        title="Today"
        description="Pick what you will work on for each project in the morning, and send your end-of-day update before you finish."
      />
      <TodaySections view={view} now={now} />
    </PageContainer>
  );
}
