import { CircleCheckIcon } from "lucide-react";
import { BoardBlockerList } from "@/components/board/board-blocker-list";
import { Badge } from "@/components/ui/badge";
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
    <section aria-labelledby="board-open-blockers" className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h2 id="board-open-blockers" className="text-lg leading-tight font-bold">
            Open blockers
          </h2>
          {blockers.length > 0 && (
            <Badge variant="outline" className="border-destructive text-destructive tabular-nums">{blockers.length}</Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">Every unresolved blocker in the project, whatever the date.</p>
      </div>
      {blockers.length === 0 ? (
        <Empty className="rounded-none border-y p-4">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CircleCheckIcon />
            </EmptyMedia>
            <EmptyTitle className="font-normal text-muted-foreground">No open blockers.</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <BoardBlockerList
          ruled
          blockers={blockers}
          wsSlug={wsSlug}
          projectKey={projectKey}
          timezone={timezone}
          resolvableIds={resolvableIds}
        />
      )}
    </section>
  );
}
