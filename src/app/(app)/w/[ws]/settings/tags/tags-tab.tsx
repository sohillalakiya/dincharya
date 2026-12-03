"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { TAG_COLORS } from "@/lib/tags";
import { deleteTagAction, recolorTagAction, renameTagAction } from "@/server/actions/tags";
import type { ActionResult } from "@/server/result";

export type TagRow = { id: string; name: string; color: string; itemCount: number };

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/** Runs an action with a submitting flag; refreshes the page on success, keeps the error message on failure. Same pattern as `settings/projects/projects-tab.tsx`. */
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

function TagRowView({ tag }: { tag: TagRow }) {
  const { run, submitting, error } = useActionRunner();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(tag.name);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  async function handleRename(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => renameTagAction({ tagId: tag.id, name }));
    if (result.ok) setEditing(false);
  }

  return (
    <tr className="border-b align-top">
      <td className="px-3 py-2">
        {editing ? (
          <form onSubmit={handleRename} className="flex items-center gap-2">
            <label className="text-sm">
              <span className="sr-only">Name for {tag.name}</span>
              <input required maxLength={30} value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
            </label>
            <Button type="submit" size="sm" disabled={submitting}>
              Save
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setEditing(false);
                setName(tag.name);
              }}
            >
              Cancel
            </Button>
          </form>
        ) : (
          <span style={{ backgroundColor: tag.color }} className="rounded-full px-2.5 py-1 text-xs text-white">
            {tag.name}
          </span>
        )}
      </td>
      <td className="px-3 py-2">
        <div className="flex gap-1">
          {TAG_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Set color ${c}`}
              aria-pressed={tag.color === c}
              disabled={submitting}
              onClick={() => run(() => recolorTagAction({ tagId: tag.id, color: c }))}
              style={{ backgroundColor: c }}
              className={`size-5 rounded-full ${tag.color === c ? "ring-2 ring-foreground ring-offset-1" : ""}`}
            />
          ))}
        </div>
      </td>
      <td className="px-3 py-2">{tag.itemCount}</td>
      <td className="px-3 py-2">
        {!editing && !confirmingDelete && (
          <div className="flex gap-2">
            <Button type="button" size="sm" variant="outline" aria-label={`Rename ${tag.name}`} onClick={() => setEditing(true)}>
              Rename
            </Button>
            <Button
              type="button"
              size="sm"
              variant="destructive"
              aria-label={`Delete ${tag.name}`}
              disabled={submitting}
              onClick={() => setConfirmingDelete(true)}
            >
              Delete
            </Button>
          </div>
        )}
        {confirmingDelete && (
          <div className="flex flex-col gap-2 rounded-lg border border-destructive/50 p-2">
            <p>
              Delete {tag.name}? {tag.itemCount === 0 ? "No items use it." : `Used by ${tag.itemCount} item(s); it will be removed from them.`}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant="destructive"
                disabled={submitting}
                onClick={() => run(() => deleteTagAction({ tagId: tag.id }))}
              >
                Confirm delete
              </Button>
              <Button type="button" size="sm" variant="outline" disabled={submitting} onClick={() => setConfirmingDelete(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
        <ErrorAlert error={error} />
      </td>
    </tr>
  );
}

export function TagsTable({ tags }: { tags: TagRow[] }) {
  if (tags.length === 0) return <p className="text-sm text-muted-foreground">No tags yet.</p>;
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="px-3 py-2 font-medium">Name</th>
          <th className="px-3 py-2 font-medium">Color</th>
          <th className="px-3 py-2 font-medium">Items</th>
          <th className="px-3 py-2 font-medium">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {tags.map((t) => (
          <TagRowView key={t.id} tag={t} />
        ))}
      </tbody>
    </table>
  );
}
