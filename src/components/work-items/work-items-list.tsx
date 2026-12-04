"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/tag-input";
import { errorMessage } from "@/lib/action-errors";
import { workItemLink } from "@/lib/links";
import { TAG_COLORS } from "@/lib/tags";
import { setItemTagsAction } from "@/server/actions/tags";
import { createWorkItemAction } from "@/server/actions/work-items";
import type { ActiveProjectMember, ProjectTag, WorkItemListRow } from "@/server/queries/work-items";
import type { ActionResult } from "@/server/result";

const TYPE_OPTIONS = ["task", "bug", "feature", "improvement", "research", "support"] as const;
const PRIORITY_OPTIONS = ["high", "medium", "low"] as const;
const STATUS_OPTIONS = ["open", "in_progress", "done", "cancelled"] as const;

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/** Runs an action with a submitting flag; refreshes the page on success, keeps the error message on failure. */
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
 * Type, status, priority, assignee and tags filters plus "over estimate only", all driven by the
 * URL's search params (no client-side filter state — the page re-reads `filters` on navigation).
 */
export function WorkItemFilters({ members, tags }: { members: ActiveProjectMember[]; tags: ProjectTag[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  function toggleTag(tagId: string, checked: boolean) {
    const current = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));
    if (checked) current.add(tagId);
    else current.delete(tagId);
    setParam("tagIds", Array.from(current).join(","));
  }

  const selectedTagIds = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));

  return (
    <div className="flex flex-wrap items-end gap-4 text-sm">
      <label className="flex flex-col gap-1">
        Type
        <select
          value={searchParams.get("type") ?? ""}
          onChange={(e) => setParam("type", e.target.value)}
          className={INPUT_CLASS}
        >
          <option value="">All</option>
          {TYPE_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        Status
        <select
          value={searchParams.get("status") ?? ""}
          onChange={(e) => setParam("status", e.target.value)}
          className={INPUT_CLASS}
        >
          <option value="">Open and in progress</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        Priority
        <select
          value={searchParams.get("priority") ?? ""}
          onChange={(e) => setParam("priority", e.target.value)}
          className={INPUT_CLASS}
        >
          <option value="">All</option>
          {PRIORITY_OPTIONS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        Assignee
        <select
          value={searchParams.get("assigneeId") ?? ""}
          onChange={(e) => setParam("assigneeId", e.target.value)}
          className={INPUT_CLASS}
        >
          <option value="">All</option>
          {members.map((m) => (
            <option key={m.userId} value={m.userId}>
              {m.name}
            </option>
          ))}
        </select>
      </label>
      {tags.length > 0 && (
        <fieldset className="flex flex-col gap-1">
          <legend className="text-sm">Tags</legend>
          <div className="flex flex-wrap gap-2.5">
            {tags.map((t) => (
              <label key={t.id} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={selectedTagIds.has(t.id)}
                  onChange={(e) => toggleTag(t.id, e.target.checked)}
                />
                {t.name}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="flex items-center gap-1.5 pb-1.5">
        <input
          type="checkbox"
          checked={searchParams.get("overEstimateOnly") === "1"}
          onChange={(e) => setParam("overEstimateOnly", e.target.checked ? "1" : "")}
        />
        Over estimate only
      </label>
    </div>
  );
}

/**
 * "New work item" button that toggles the create form (screens.md: type, title, description,
 * estimate; optional priority, assignee, tags). `createWorkItemSchema` has no `tags` field (Tasks
 * 4.1/4.2 are off-limits), so tags are applied with a second request after a successful create:
 * `setItemTagsAction` with the new item's id and the chosen names (Task 4.8).
 */
export function CreateWorkItemForm({
  projectId,
  workspaceId,
  members,
}: {
  projectId: string;
  workspaceId: string;
  members: ActiveProjectMember[];
}) {
  const { run, submitting, error } = useActionRunner();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<(typeof TYPE_OPTIONS)[number]>("task");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<(typeof PRIORITY_OPTIONS)[number]>("medium");
  const [estimateDays, setEstimateDays] = useState("1");
  const [assigneeId, setAssigneeId] = useState("");
  const [tagNames, setTagNames] = useState<string[]>([]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() =>
      createWorkItemAction({
        projectId,
        source: "list",
        type,
        title,
        description,
        priority,
        estimateDays: Number(estimateDays),
        assigneeId: assigneeId || undefined,
      }),
    );
    if (!result.ok) return;
    if (tagNames.length > 0) {
      await run(() => setItemTagsAction({ workItemId: result.data.id, names: tagNames }));
    }
    setType("task");
    setTitle("");
    setDescription("");
    setPriority("medium");
    setEstimateDays("1");
    setAssigneeId("");
    setTagNames([]);
    setOpen(false);
  }

  if (!open) {
    return (
      <Button type="button" onClick={() => setOpen(true)} className="self-start">
        New work item
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3 rounded-lg border border-border p-4">
      <h2 className="text-lg font-semibold">New work item</h2>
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
      <label className="flex flex-col gap-1 text-sm">
        Priority
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as (typeof PRIORITY_OPTIONS)[number])}
          className={INPUT_CLASS}
        >
          {PRIORITY_OPTIONS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Assignee
        <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} className={INPUT_CLASS}>
          <option value="">Unassigned</option>
          {members.map((m) => (
            <option key={m.userId} value={m.userId}>
              {m.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Tags
        <TagInput
          workspaceId={workspaceId}
          value={tagNames.map((name) => ({ id: name, name, color: TAG_COLORS[0] }))}
          onChange={setTagNames}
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

/** Columns per screens.md: number, title, tags, type, priority, status, assignee, estimate, days worked, over-estimate badge. */
export function WorkItemsTable({
  items,
  wsSlug,
  projectKey,
}: {
  items: WorkItemListRow[];
  wsSlug: string;
  projectKey: string;
}) {
  if (items.length === 0) return <p className="text-sm text-muted-foreground">No work items match these filters.</p>;
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="px-3 py-2 font-medium">Number</th>
          <th className="px-3 py-2 font-medium">Title</th>
          <th className="px-3 py-2 font-medium">Tags</th>
          <th className="px-3 py-2 font-medium">Type</th>
          <th className="px-3 py-2 font-medium">Priority</th>
          <th className="px-3 py-2 font-medium">Status</th>
          <th className="px-3 py-2 font-medium">Assignee</th>
          <th className="px-3 py-2 font-medium">Estimate</th>
          <th className="px-3 py-2 font-medium">Days worked</th>
          <th className="px-3 py-2 font-medium">
            <span className="sr-only">Over estimate</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => {
          const href = workItemLink(wsSlug, projectKey, item.number);
          return (
            <tr key={item.id} className="border-b align-top">
              <td className="px-3 py-2 font-mono">
                <Link href={href} className="hover:underline">
                  {projectKey}-{item.number}
                </Link>
              </td>
              <td className="px-3 py-2">
                <Link href={href} className="hover:underline">
                  {item.title}
                </Link>
              </td>
              <td className="px-3 py-2">
                <div className="flex flex-wrap gap-1">
                  {item.tags.map((t) => (
                    <span key={t.id} style={{ backgroundColor: t.color }} className="rounded-full px-2 py-0.5 text-xs text-white">
                      {t.name}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-3 py-2">{item.type}</td>
              <td className="px-3 py-2">{item.priority}</td>
              <td className="px-3 py-2">{item.status}</td>
              <td className="px-3 py-2">{item.assigneeName ?? "Unassigned"}</td>
              <td className="px-3 py-2">{item.estimateDays}</td>
              <td className="px-3 py-2">{item.daysWorked}</td>
              <td className="px-3 py-2">
                {item.overEstimate && (
                  <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive">Over estimate</span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
