import { PageContainer } from "@/components/page-header";
import { PageHeadingSkeleton, RegisterSkeleton } from "@/components/page-skeleton";

/**
 * Shown while the project page loads, under the project bar (which stays put): the project's printed
 * key and name, then a ruled section.
 */
export default function ProjectLoading() {
  return (
    <PageContainer>
      <div role="status" aria-label="Loading project" className="flex flex-col gap-8">
        <PageHeadingSkeleton code />
        <RegisterSkeleton rows={2} columns={2} />
      </div>
    </PageContainer>
  );
}
