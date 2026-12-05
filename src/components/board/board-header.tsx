import { BoardTabs } from "@/components/board/board-tabs";
import { PageHeader } from "@/components/page-header";

/**
 * The board's `<h1>`: the project key in heavy condensed type beside the project name (read as
 * "Website (WEB)"), a line of context for the open tab, and the Day/Summary tabs on the right.
 */
export function BoardHeader({ project, description }: { project: { name: string; key: string }; description?: React.ReactNode }) {
  return (
    <PageHeader
      title={
        <span className="flex items-baseline gap-3">
          <span aria-hidden="true" className="font-condensed text-[2.5rem] leading-[0.9] font-black tracking-[0.01em]">
            {project.key}
          </span>
          <span className="text-xl font-bold">
            {project.name}
            <span className="sr-only"> ({project.key})</span>
          </span>
        </span>
      }
      description={description}
      actions={<BoardTabs />}
    />
  );
}
