import { TimerIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="text-base font-semibold">Over estimate</h2>
        </CardTitle>
        <CardDescription>Work items that took more days than estimated, whatever the date.</CardDescription>
        {items.length > 0 && (
          <CardAction>
            <Badge variant="outline" className="border-destructive text-destructive">{items.length}</Badge>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <Empty className="p-4">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <TimerIcon />
              </EmptyMedia>
              <EmptyTitle className="font-normal text-muted-foreground">No work items are over estimate.</EmptyTitle>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={item.workItemId} className="flex flex-col gap-1.5 rounded-lg border border-border p-3 text-sm">
                <Link href={workItemLink(wsSlug, projectKey, item.number)} className="w-fit font-medium hover:underline">
                  <span className="font-mono text-xs text-muted-foreground">
                    {projectKey}-{item.number}
                  </span>{" "}
                  {item.title}
                </Link>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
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
      </CardContent>
    </Card>
  );
}
