import { PageContainer } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";

/** One section while it loads: its title, then a block for its content. */
function SectionSkeleton({ content }: { content: string }) {
  return (
    <div className="space-y-3">
      <Skeleton className="h-5 w-28" />
      <Skeleton className={content} />
    </div>
  );
}

/** The detail page's shape while it loads: header, then the main and side columns of sections. */
export default function Loading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading" className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-5 w-56" />
          <Skeleton className="h-8 w-96 max-w-full" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-16">
            <SectionSkeleton content="h-12 w-full" />
            <SectionSkeleton content="h-16 w-full" />
            <SectionSkeleton content="h-32 w-full" />
          </div>
          <div className="space-y-16">
            <SectionSkeleton content="h-28 w-full" />
            <SectionSkeleton content="h-24 w-full" />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
