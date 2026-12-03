"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { createAndPlanWorkItemAction } from "@/server/actions/day-plans";
import type { ActionResult } from "@/server/result";

const TYPE_OPTIONS = ["task", "bug", "feature", "improvement", "research", "support"] as const;

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/** Same pattern as `work-items-list.tsx`'s `CreateWorkItemForm`: a toggle-visibility inline form, not a dialog primitive (this project has none yet). */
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
 * "+ New work item" (screens.md): a toggle-visibility inline form, mirroring `CreateWorkItemForm`'s
 * interaction exactly rather than introducing a dialog primitive. Fields are type/title/description/
 * estimate only — no assignee (meaningless under `source: "today"`, which `createAndPlanWorkItem`
 * always forces to the actor) and no tags/priority input (priority defaults `"medium"` server-side),
 * matching screens.md's "same required fields (type, title, description, estimate)". On success,
 * `useActionRunner` calls `router.refresh()`, the same refresh mechanism `item-picker.tsx` already
 * uses after a mutation, so the new entry shows up in the picker without a second mechanism.
 */
export function NewItemDialog({ projectId }: { projectId: string }) {
  const { run, submitting, error } = useActionRunner();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<(typeof TYPE_OPTIONS)[number]>("task");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimateDays, setEstimateDays] = useState("1");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() =>
      createAndPlanWorkItemAction({
        projectId,
        type,
        title,
        description,
        estimateDays: Number(estimateDays),
        priority: "medium", // no priority input: kept minimal per screens.md's field list; the schema defaults it anyway.
      }),
    );
    if (!result.ok) return;
    setType("task");
    setTitle("");
    setDescription("");
    setEstimateDays("1");
    setOpen(false);
  }

  if (!open) {
    return (
      <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)} className="self-start">
        + New work item
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3 rounded-lg border border-border p-3">
      <label className="flex flex-col gap-1 text-sm">
        Type
        <select value={type} onChange={(e) => setType(e.target.value as (typeof TYPE_OPTIONS)[number])} className={INPUT_CLASS}>
          {TYPE_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Title
        <input required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} className={INPUT_CLASS} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Description
        <textarea
          required
          maxLength={10000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={`${INPUT_CLASS} min-h-24`}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Estimate (days)
        <input
          required
          type="number"
          min={0.5}
          max={60}
          step={0.5}
          value={estimateDays}
          onChange={(e) => setEstimateDays(e.target.value)}
          className={INPUT_CLASS}
        />
      </label>
      <ErrorAlert error={error} />
      <div className="flex gap-2">
        <Button type="submit" disabled={submitting}>
          Create
        </Button>
        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
