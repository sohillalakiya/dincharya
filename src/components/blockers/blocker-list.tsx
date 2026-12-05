"use client";

import { CheckCircle2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/format";
import { useAction } from "@/lib/use-action";
import { resolveBlockerAction } from "@/server/actions/blockers";
import type { WorkItemDetail } from "@/server/queries/work-items";

/**
 * One blocker row: who raised it, when, the description, and, for an open blocker the actor may
 * resolve (`blocker.resolve`: the raiser, leads, WS admins, Super Admin), a Resolve button. The page
 * works out `canResolve` on the server; the action checks it again.
 */
function BlockerRowView({
  blocker,
  timezone,
  canResolve,
}: {
  blocker: WorkItemDetail["blockers"][number];
  timezone: string;
  canResolve: boolean;
}) {
  const { run, submitting, error } = useAction();
  const resolved = blocker.resolvedAt !== null;

  return (
    <li className="flex flex-col gap-2 border-b py-3 text-sm last:border-b-0 last:pb-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {resolved ? <Badge variant="secondary">Resolved</Badge> : <Badge variant="outline" className="border-destructive text-destructive">Open</Badge>}
          <span className="text-xs text-muted-foreground">
            Raised by {blocker.raisedByName} &middot; {formatDateTime(blocker.raisedAt, timezone)}
          </span>
        </div>
        {!resolved && canResolve && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={submitting}
            onClick={() => run(() => resolveBlockerAction({ blockerId: blocker.id }), { success: "Blocker resolved" })}
          >
            Resolve
          </Button>
        )}
      </div>
      <p className={resolved ? "whitespace-pre-wrap text-muted-foreground" : "whitespace-pre-wrap"}>{blocker.description}</p>
      {blocker.resolvedAt && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CheckCircle2Icon aria-hidden="true" className="size-3.5 text-success" />
          Resolved by {blocker.resolvedByName} &middot; {formatDateTime(blocker.resolvedAt, timezone)}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </li>
  );
}

/** Open and resolved blockers for one work item, newest first (the order `getWorkItemDetail` already returns them in). */
/**
 * `timezone` is the workspace's: times show in its local time, the same on the server and in the
 * browser. `resolvableIds` are the blockers whose Resolve shows (see `resolvableBlockerIds`).
 */
export function BlockerList({
  blockers,
  timezone,
  resolvableIds,
}: {
  blockers: WorkItemDetail["blockers"];
  timezone: string;
  resolvableIds: string[];
}) {
  if (blockers.length === 0) return <p className="text-sm text-muted-foreground">No blockers.</p>;
  return (
    // Ruled rows under a hairline, like the page's other lists: a blocker is a line on the paper, not a box.
    <ul className="flex flex-col border-t">
      {blockers.map((b) => (
        <BlockerRowView key={b.id} blocker={b} timezone={timezone} canResolve={resolvableIds.includes(b.id)} />
      ))}
    </ul>
  );
}
