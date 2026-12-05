import { PageContainer } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";

/** One section while it loads: its title over the 2px ink rule, then a block for its content. */
function SectionSkeleton({ content }: { content: string }) {
  return (
    <div className="space-y-4">
      <div className="border-b-2 border-rule-strong pb-2">
        <Skeleton className="h-5 w-28" />
      </div>
      <Skeleton className={content} />
    </div>
  );
}

/** The detail page's shape while it loads: the printed heading on its rule, then the main and side columns. */
export default function Loading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading" className="space-y-8">
        <div className="space-y-3 border-b-2 border-rule-strong pb-6">
          <div className="flex flex-wrap items-end gap-4">
            <Skeleton className="h-12 w-32" />
            <Skeleton className="h-8 w-96 max-w-full" />
          </div>
          <Skeleton className="h-5 w-72 max-w-full" />
        </div>
        <div className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-12">
            <SectionSkeleton content="h-12 w-full" />
            <SectionSkeleton content="h-16 w-full" />
            <SectionSkeleton content="h-32 w-full" />
          </div>
          <div className="space-y-12">
            <SectionSkeleton content="h-28 w-full" />
            <SectionSkeleton content="h-24 w-full" />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
