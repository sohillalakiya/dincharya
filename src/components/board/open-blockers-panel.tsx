import { CircleCheckIcon } from "lucide-react";
import { BoardBlockerList } from "@/components/board/board-blocker-list";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import type { BoardBlocker } from "@/server/board/day";

/** Every open blocker in the project, whatever its date (screens.md's "Open blockers panel"); leads and workspace admins can Resolve here. */
export function OpenBlockersPanel({
  blockers,
  wsSlug,
  projectKey,
  timezone,
  resolvableIds,
}: {
  blockers: BoardBlocker[];
  wsSlug: string;
  projectKey: string;
  timezone: string;
  resolvableIds: string[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="text-base font-semibold">Open blockers</h2>
        </CardTitle>
        <CardDescription>Every unresolved blocker in the project, whatever the date.</CardDescription>
        {blockers.length > 0 && (
          <CardAction>
            <Badge variant="outline" className="border-destructive text-destructive">{blockers.length}</Badge>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        {blockers.length === 0 ? (
          <Empty className="p-4">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <CircleCheckIcon />
              </EmptyMedia>
              <EmptyTitle className="font-normal text-muted-foreground">No open blockers.</EmptyTitle>
            </EmptyHeader>
          </Empty>
        ) : (
          <BoardBlockerList blockers={blockers} wsSlug={wsSlug} projectKey={projectKey} timezone={timezone} resolvableIds={resolvableIds} />
        )}
      </CardContent>
    </Card>
  );
}
