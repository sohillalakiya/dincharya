import { PageContainer } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shown while the board loads, including after a date, member, tag or tab change (each is a new URL):
 * the board's own shape (header and tabs, filters, stat cards, member cards), so the switch reads as
 * progress rather than a frozen page.
 */
export default function BoardLoading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading board" className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Skeleton className="h-9 w-40 rounded-lg" />
        </div>

        <Skeleton className="h-[4.75rem] w-full rounded-xl" />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {Array.from({ length: 7 }, (_, i) => (
            <Skeleton key={i} className="h-[4.25rem] rounded-xl" />
          ))}
        </div>

        <div className="space-y-3">
          <Skeleton className="h-5 w-16" />
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="space-y-3 rounded-lg border bg-card p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-14 rounded-full" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
              <Skeleton className="h-16 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
