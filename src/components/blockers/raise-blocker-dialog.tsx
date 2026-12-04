"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { raiseBlockerAction } from "@/server/actions/blockers";
import type { ActionResult } from "@/server/result";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/** Same pattern as `today/new-item-dialog.tsx`'s `NewItemDialog`: a toggle-visibility inline form, not a dialog primitive (this project has none yet). */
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
 * "Raise blocker" (screens.md: "a small dialog with a description field"), shown both on a `/today`
 * entry (`item-picker.tsx`'s `EntryRow`) and on the work item detail page (`work-item-detail.tsx`) —
 * each passes the relevant `workItemId`. Rendered unconditionally regardless of the actor's role,
 * same pattern as every other control in this app's client components: `blocker.raise` is "any
 * active project member", so a denied actor (outside the project entirely) would already not be
 * able to reach either page it's shown on in practice; the server's `NOT_FOUND` still shows in
 * `ErrorAlert` if that ever changes.
 */
export function RaiseBlockerDialog({ workItemId }: { workItemId: string }) {
  const { run, submitting, error } = useActionRunner();
  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => raiseBlockerAction({ workItemId, description }));
    if (!result.ok) return;
    setDescription("");
    setOpen(false);
  }

  if (!open) {
    return (
      <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
        Raise blocker
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 rounded-lg border border-border p-2">
      <label className="flex flex-col gap-1 text-xs text-muted-foreground">
        Description
        <textarea
          required
          maxLength={1000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={INPUT_CLASS}
        />
      </label>
      <ErrorAlert error={error} />
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={submitting}>
          Raise
        </Button>
        <Button type="button" variant="outline" size="sm" disabled={submitting} onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
