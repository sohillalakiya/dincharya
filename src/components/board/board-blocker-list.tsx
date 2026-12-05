import Link from "next/link";
import { BlockerList } from "@/components/blockers/blocker-list";
import { workItemLink } from "@/lib/links";
import { cn } from "@/lib/utils";
import type { BoardBlocker } from "@/server/board/day";
import type { BlockerRow } from "@/server/queries/work-items";

/**
 * Adapts a `BoardBlocker` (Task 7.2's smaller shape) to `BlockerList`'s `BlockerRow` prop type so
 * the existing component/Resolve action can be reused as-is (per the sprint's controller ruling).
 * `getBoardDay` only ever returns open blockers, so the resolved fields are always null here.
 */
function toBlockerRow(blocker: BoardBlocker): BlockerRow {
  return {
    id: blocker.id,
    description: blocker.description,
    raisedBy: blocker.raisedBy,
    raisedByName: blocker.raisedByName,
    raisedAt: blocker.raisedAt,
    resolvedAt: null,
    resolvedBy: null,
    resolvedByName: null,
  };
}

/**
 * Open blockers for the board (per-member or project-wide), each shown with its work item — unlike
 * the work item detail page, a board blocker needs that context since it isn't implied by the page.
 * Resolve is `BlockerList`'s own button, reused unchanged for each blocker. `ruled` sets the list
 * under a 2px ink rule with hairlines between blockers, for the project-wide Open blockers section.
 */
export function BoardBlockerList({
  blockers,
  wsSlug,
  projectKey,
  timezone,
  resolvableIds,
  ruled = false,
}: {
  blockers: BoardBlocker[];
  wsSlug: string;
  projectKey: string;
  timezone: string;
  resolvableIds: string[];
  ruled?: boolean;
}) {
  if (blockers.length === 0) return <p className="text-sm text-muted-foreground">No open blockers.</p>;
  return (
    <ul className={cn("flex flex-col", ruled ? "border-t-2 border-rule-strong" : "gap-3")}>
      {blockers.map((blocker) => (
        <li key={blocker.id} className={cn("flex flex-col gap-1.5", ruled && "border-b py-3")}>
          <Link
            href={workItemLink(wsSlug, projectKey, blocker.workItemNumber)}
            className="w-fit text-sm font-medium hover:underline"
          >
            <span className="font-semibold text-indigo-ink tabular-nums">
              {projectKey}-{blocker.workItemNumber}
            </span>{" "}
            {blocker.workItemTitle}
          </Link>
          <BlockerList blockers={[toBlockerRow(blocker)]} timezone={timezone} resolvableIds={resolvableIds} />
        </li>
      ))}
    </ul>
  );
}
