import { PageContainer } from "@/components/page-header";
import { PageHeadingSkeleton, RegisterSkeleton } from "@/components/page-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

/** Shown while the work items list loads (also after a filter change): title, the filter row, the register. */
export default function WorkItemsLoading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading work items" className="flex flex-col gap-8">
        <PageHeadingSkeleton />
        <div className="flex flex-wrap gap-3">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-9 w-36" />
          ))}
        </div>
        <RegisterSkeleton rows={8} columns={5} />
      </div>
    </PageContainer>
  );
}
