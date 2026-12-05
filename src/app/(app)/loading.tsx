import { PageContainer } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";

/** Shown while any app page loads: a page-shaped skeleton, so navigation never looks frozen. */
export default function Loading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading" className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-28 w-full rounded-xl" />
      </div>
    </PageContainer>
  );
}
