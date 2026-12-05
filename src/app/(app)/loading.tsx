import { PageContainer } from "@/components/page-header";
import { PageHeadingSkeleton, RegisterSkeleton } from "@/components/page-skeleton";

/** Shown while any app page loads that has no loading shape of its own: a title, then a ruled register. */
export default function Loading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading" className="flex flex-col gap-8">
        <PageHeadingSkeleton />
        <RegisterSkeleton />
      </div>
    </PageContainer>
  );
}
