import Link from "next/link";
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
    <div className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold">Over estimate</h2>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No work items are over estimate.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item.workItemId} className="rounded-lg border border-border p-3 text-sm">
              <Link href={workItemLink(wsSlug, projectKey, item.number)} className="font-medium hover:underline">
                {projectKey}-{item.number} {item.title}
              </Link>
              <p className="mt-1 text-muted-foreground">
                Original estimate: {item.originalEstimateDays ?? item.estimateDays} &middot; Current estimate:{" "}
                {item.estimateDays} &middot; Days worked: {item.daysWorked}
              </p>
              <p className="text-muted-foreground">Assignee: {item.assigneeName ?? "Unassigned"}</p>
              {item.latestOverrunReason && <p className="mt-1 whitespace-pre-wrap">{item.latestOverrunReason}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
