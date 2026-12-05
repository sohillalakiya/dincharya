import { BoardTabs } from "@/components/board/board-tabs";
import { PageHeader } from "@/components/page-header";

/**
 * The board's `<h1>` (project name and key, same shape as every other project page's) with a line
 * of context for the open tab, and the Day/Summary tabs on the right.
 */
export function BoardHeader({ project, description }: { project: { name: string; key: string }; description?: React.ReactNode }) {
  return (
    <PageHeader
      title={
        <>
          {project.name} <span className="font-mono text-lg font-normal text-muted-foreground">({project.key})</span>
        </>
      }
      description={description}
      actions={<BoardTabs />}
    />
  );
}
