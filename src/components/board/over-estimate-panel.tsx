import { TimerIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { workItemLink } from "@/lib/links";
import type { OverEstimateItem } from "@/server/board/day";

/** Every work item over estimate in the project, regardless of the chosen date (screens.md's "Over-estimate panel"). */
export function OverEstimatePanel({
  items,
  wsSlug,
  projectKey,
}: {
  items: OverEstimateItem[];
  wsSlug: string;
  projectKey: string;
}) {
  return (
    <section aria-labelledby="board-over-estimate" className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h2 id="board-over-estimate" className="text-lg leading-tight font-bold">
            Over estimate
          </h2>
          {items.length > 0 && (
            <Badge variant="outline" className="border-destructive text-destructive tabular-nums">{items.length}</Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">Work items that took more days than estimated, whatever the date.</p>
      </div>
      {items.length === 0 ? (
        <Empty className="rounded-none border-y p-4">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <TimerIcon />
            </EmptyMedia>
            <EmptyTitle className="font-normal text-muted-foreground">No work items are over estimate.</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="flex flex-col border-t-2 border-rule-strong">
          {items.map((item) => (
            <li key={item.workItemId} className="flex flex-col gap-1.5 border-b py-3 text-sm">
              <Link href={workItemLink(wsSlug, projectKey, item.number)} className="w-fit font-medium hover:underline">
                <span className="font-mono text-xs text-muted-foreground">
                  {projectKey}-{item.number}
                </span>{" "}
                {item.title}
              </Link>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums">
                <span>Original estimate: {item.originalEstimateDays ?? item.estimateDays}</span>
                <span>Current estimate: {item.estimateDays}</span>
                <span className="font-medium text-destructive">Days worked: {item.daysWorked}</span>
                <span>Assignee: {item.assigneeName ?? "Unassigned"}</span>
              </div>
              {item.latestOverrunReason && (
                <p className="rounded-md bg-muted/60 px-2.5 py-1.5 whitespace-pre-wrap">{item.latestOverrunReason}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
