import { PageContainer } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shown while the board loads, including after a date, member, tag or tab change (each is a new URL):
 * the day sheet's own shape (title and tabs, filters, dateline and tally, roster lines), so the switch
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

        <div className="space-y-4 border-b-2 border-rule-strong pb-4">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex items-end gap-4">
              <Skeleton className="h-[4.5rem] w-16" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-28" />
                <Skeleton className="h-6 w-40" />
              </div>
            </div>
            <div className="flex gap-8">
              <Skeleton className="h-12 w-28" />
              <Skeleton className="h-12 w-28" />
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
