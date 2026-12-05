import { PageContainer } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shown while the board loads, including after a date, member, tag or tab change (each is a new URL):
 * the day sheet's own shape (title and tabs, filters, the dateline's leaf and tally, roster lines), so the switch
 * reads as progress rather than a frozen page.
 */
export default function BoardLoading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading board" className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-9 w-56" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Skeleton className="h-9 w-36" />
        </div>

        <div className="flex flex-wrap gap-4">
          <Skeleton className="h-14 w-40" />
          <Skeleton className="h-14 w-48" />
          <Skeleton className="h-14 w-64" />
        </div>

        {/* The dateline's leaf (tear-off edge, date, week, due times), then the tally line on its 2px rule. */}
        <div className="space-y-4 border-b-2 border-rule-strong pb-4">
          <div className="rounded-[0.25rem] border">
            <div className="h-5 border-b-2 border-dotted" />
            <div className="flex flex-col gap-4 px-4 pt-3 pb-4 sm:px-5 xl:flex-row xl:items-end xl:justify-between">
              <div className="flex items-end gap-4">
                <Skeleton className="h-28 w-20 xl:h-32" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-7 w-40" />
                </div>
              </div>
              <Skeleton className="h-14 w-full md:w-80" />
              <div className="flex gap-8 xl:flex-col xl:gap-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-8 w-48" />
              </div>
            </div>
          </div>
          <Skeleton className="h-6 w-full max-w-3xl" />
        </div>

        <div className="space-y-3 pt-2">
          <Skeleton className="h-6 w-16" />
          <div className="border-t">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex items-center gap-4 border-b py-3">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
