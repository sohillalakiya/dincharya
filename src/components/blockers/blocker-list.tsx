"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { resolveBlockerAction } from "@/server/actions/blockers";
import type { WorkItemDetail } from "@/server/queries/work-items";
import type { ActionResult } from "@/server/result";

/** Same pattern as every other client component here. */
function useActionRunner() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run<T>(action: () => Promise<ActionResult<T>>): Promise<ActionResult<T>> {
    setSubmitting(true);
    setError(null);
    const result = await action();
    setSubmitting(false);
    if (result.ok) router.refresh();
    else setError(errorMessage(result));
    return result;
  }

  return { run, submitting, error };
}

function ErrorAlert({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="text-sm text-destructive">
      {error}
    </p>
  );
}

/**
 * One blocker row: who raised it, when, the description, and — for an open blocker — a Resolve
 * button. Rendered unconditionally regardless of the actor's role, same pattern as every other
 * control on the work item detail page (`WorkItemEditForm`/`WorkItemDeleteControl`): `blocker.resolve`
 * is narrower than the page's own `project.view`, so a denied actor sees the button and gets the
 * server's `NOT_FOUND` in `ErrorAlert` rather than having it hidden client-side.
 */
function BlockerRowView({ blocker }: { blocker: WorkItemDetail["blockers"][number] }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <li className="flex flex-col gap-1.5 rounded-lg border border-border p-3 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          Raised by {blocker.raisedByName} &middot; {blocker.raisedAt.toLocaleString()}
        </span>
        {blocker.resolvedAt ? (
          <span>
            Resolved by {blocker.resolvedByName} &middot; {blocker.resolvedAt.toLocaleString()}
          </span>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={submitting}
            onClick={() => run(() => resolveBlockerAction({ blockerId: blocker.id }))}
          >
            Resolve
          </Button>
        )}
      </div>
      <p className="whitespace-pre-wrap">{blocker.description}</p>
      <ErrorAlert error={error} />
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
