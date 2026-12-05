"use client";

import { CheckCircle2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAction } from "@/lib/use-action";
import { resolveBlockerAction } from "@/server/actions/blockers";
import type { WorkItemDetail } from "@/server/queries/work-items";

function formatWhen(d: Date): string {
  return d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

/**
 * One blocker row: who raised it, when, the description, and — for an open blocker — a Resolve
 * button. Rendered unconditionally regardless of the actor's role, same pattern as every other
 * control on the work item detail page (`WorkItemEditForm`/`WorkItemDeleteControl`): `blocker.resolve`
 * is narrower than the page's own `project.view`, so a denied actor sees the button and gets the
 * server's `NOT_FOUND` (inline and as a toast) rather than having it hidden client-side.
 */
function BlockerRowView({ blocker }: { blocker: WorkItemDetail["blockers"][number] }) {
  const { run, submitting, error } = useAction();
  const resolved = blocker.resolvedAt !== null;

  return (
    <li className="flex flex-col gap-2 rounded-lg border bg-card p-3 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {resolved ? <Badge variant="secondary">Resolved</Badge> : <Badge variant="destructive">Open</Badge>}
          <span className="text-xs text-muted-foreground">
            Raised by {blocker.raisedByName} &middot; {formatWhen(blocker.raisedAt)}
          </span>
        </div>
        {!resolved && (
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
          <CheckCircle2Icon aria-hidden="true" className="size-3.5 text-emerald-600" />
          Resolved by {blocker.resolvedByName} &middot; {formatWhen(blocker.resolvedAt)}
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
export function BlockerList({ blockers }: { blockers: WorkItemDetail["blockers"] }) {
  if (blockers.length === 0) return <p className="text-sm text-muted-foreground">No blockers.</p>;
  return (
    <ul className="flex flex-col gap-2">
      {blockers.map((b) => (
        <BlockerRowView key={b.id} blocker={b} />
      ))}
    </ul>
  );
}
