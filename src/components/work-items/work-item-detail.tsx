"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/tag-input";
import { BlockerList } from "@/components/blockers/blocker-list";
import { RaiseBlockerDialog } from "@/components/blockers/raise-blocker-dialog";
import { errorMessage } from "@/lib/action-errors";
import {
  addNoteAction,
  cancelWorkItemAction,
  changeAssigneeAction,
  changeStatusAction,
  deleteNoteAction,
  deleteWorkItemAction,
  reEstimateAction,
  uncancelWorkItemAction,
  updateWorkItemAction,
} from "@/server/actions/work-items";
import { setItemTagsAction } from "@/server/actions/tags";
import type { ActiveProjectMember, WorkItemDetail } from "@/server/queries/work-items";
import type { ActionResult } from "@/server/result";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";
// Same options as `work-items-list.tsx`'s create form (`updateWorkItemSchema`'s `type`/`priority` enums).
const TYPE_OPTIONS = ["task", "bug", "feature", "improvement", "research", "support"] as const;
const PRIORITY_OPTIONS = ["high", "medium", "low"] as const;

/** Runs an action with a submitting flag; refreshes the page on success, keeps the error message on failure. Same pattern as `work-items-list.tsx` and `settings/projects/projects-tab.tsx`. */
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

/** Number, title, type, priority, status, assignee and reporter, plus the description. */
export function WorkItemHeader({ item }: { item: WorkItemDetail }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-xl font-semibold">
        {item.title} <span className="font-mono text-base text-muted-foreground">#{item.number}</span>
      </h1>
      <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
        <div>
          <dt className="inline font-medium text-foreground">Type:</dt> <dd className="inline">{item.type}</dd>
        </div>
        <div>
          <dt className="inline font-medium text-foreground">Priority:</dt> <dd className="inline">{item.priority}</dd>
        </div>
        <div>
          <dt className="inline font-medium text-foreground">Status:</dt> <dd className="inline">{item.status}</dd>
        </div>
        <div>
          <dt className="inline font-medium text-foreground">Assignee:</dt>{" "}
          <dd className="inline">{item.assigneeName ?? "Unassigned"}</dd>
        </div>
        <div>
          <dt className="inline font-medium text-foreground">Reporter:</dt> <dd className="inline">{item.reporterName}</dd>
        </div>
      </dl>
      <p className="whitespace-pre-wrap text-sm">{item.description}</p>
    </div>
  );
}

/**
 * Edit toggle for title/description/type/priority (Task 4.6). Always rendered regardless of the
 * actor's role (same choice as the cancel/un-cancel controls): `workItem.edit` is narrower than
 * `project.view`, so a denied actor sees the form but gets the server's `NOT_FOUND` in `ErrorAlert`.
 */
function WorkItemEditForm({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useActionRunner();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description);
  const [type, setType] = useState<WorkItemDetail["type"]>(item.type);
  const [priority, setPriority] = useState<WorkItemDetail["priority"]>(item.priority);

  if (!editing) {
    return (
      <Button type="button" variant="outline" onClick={() => setEditing(true)}>
        Edit
      </Button>
    );
  }

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const result = await run(() => updateWorkItemAction({ id: item.id, title, description, type, priority }));
        if (result.ok) setEditing(false);
      }}
    >
      <label className="flex flex-col gap-1 text-sm">
        Title
        <input className={INPUT_CLASS} value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Description
        <textarea className={INPUT_CLASS} value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Type
        <select className={INPUT_CLASS} value={type} onChange={(e) => setType(e.target.value as WorkItemDetail["type"])}>
          {TYPE_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Priority
        <select
          className={INPUT_CLASS}
          value={priority}
          onChange={(e) => setPriority(e.target.value as WorkItemDetail["priority"])}
        >
          {PRIORITY_OPTIONS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <div className="flex gap-2">
        <Button type="submit" disabled={submitting}>
          Save
        </Button>
        <Button type="button" variant="outline" disabled={submitting} onClick={() => setEditing(false)}>
          Cancel
        </Button>
      </div>
      <ErrorAlert error={error} />
    </form>
  );
}

/**
 * Quick status buttons for the current status only: "Start" and "Mark done" from `open`; "Mark
 * done" from `in_progress`; "Reopen" only from `done` (never offered otherwise, per the brief).
 * Hidden entirely once `cancelled` — un-cancel first, via `WorkItemCancelControls`.
 */
function WorkItemStatusControls({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useActionRunner();

  if (item.status === "cancelled") return null;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap gap-2">
        {item.status === "open" && (
          <Button
            type="button"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => changeStatusAction({ id: item.id, to: "in_progress" }))}
          >
            Start
          </Button>
        )}
        {item.status !== "done" && (
          <Button
            type="button"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => changeStatusAction({ id: item.id, to: "done" }))}
          >
            Mark done
          </Button>
        )}
        {item.status === "done" && (
          <Button
            type="button"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => changeStatusAction({ id: item.id, to: "reopen" }))}
          >
            Reopen
          </Button>
        )}
      </div>
      <ErrorAlert error={error} />
    </div>
  );
}

/**
 * Assignee quick-change: a `<select>` of the project's active members (reusing
 * `listActiveProjectMembers`, Task 4.4), submitting on change. Renders for every viewer of this page
 * regardless of role — `workItem.assign` is "any project member", the same rule as the page's own
 * `project.view`, so every viewer who can reach the detail page can already use it.
 */
function WorkItemAssigneeControl({ item, members }: { item: WorkItemDetail; members: ActiveProjectMember[] }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex flex-col gap-1 text-sm">
        Assignee
        <select
          defaultValue={item.assigneeId ?? ""}
          disabled={submitting}
          onChange={(e) => run(() => changeAssigneeAction({ id: item.id, assigneeId: e.target.value || null }))}
          className={INPUT_CLASS}
        >
          <option value="">Unassigned</option>
          {members.map((m) => (
            <option key={m.userId} value={m.userId}>
              {m.name}
            </option>
          ))}
        </select>
      </label>
      <ErrorAlert error={error} />
    </div>
  );
}

/**
 * Cancel / Un-cancel, shown only for the action that makes sense given the current status (never
 * both). Rendered unconditionally with respect to the actor's role, though: `workItem.edit` is
 * narrower than `project.view` (reporter/leads/WS admins/Super Admin only), so a member who only
 * reports but isn't this item's reporter sees the button and gets the server's `NOT_FOUND` in this
 * `ErrorAlert` rather than having the button hidden client-side.
 */
function WorkItemCancelControls({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex gap-2">
        {item.status !== "cancelled" && (
          <Button
            type="button"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => cancelWorkItemAction({ id: item.id }))}
          >
            Cancel
          </Button>
        )}
        {item.status === "cancelled" && (
          <Button
            type="button"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => uncancelWorkItemAction({ id: item.id }))}
          >
            Un-cancel
          </Button>
        )}
      </div>
      <ErrorAlert error={error} />
    </div>
  );
}

/**
 * Delete button (Task 4.6). Per screens.md it's shown "only when the item has no plan entries and
 * the user is allowed to delete it" — neither fact is available client-side here (same situation
 * Task 4.5 was in for cancel/un-cancel), so it's always rendered and the server's `CONFLICT`/
 * `NOT_FOUND` shows in `ErrorAlert`. On success, redirects to the list page (this item's own detail
 * URL would otherwise 404 on refresh) by dropping the trailing `/{number}` segment.
 */
function WorkItemDeleteControl({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useActionRunner();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-1.5">
      <Button
        type="button"
        variant="destructive"
        disabled={submitting}
        onClick={async () => {
          const result = await run(() => deleteWorkItemAction({ id: item.id }));
          if (result.ok) router.push(pathname.replace(/\/[^/]+$/, ""));
        }}
      >
        Delete
      </Button>
      <ErrorAlert error={error} />
    </div>
  );
}

/**
 * Coloured chips, with an "Edit tags" toggle to a `TagInput` (Task 4.8). Rendered unconditionally
 * with respect to the actor's role (same choice as every other control on this page):
 * `workItem.tag` is "any project member", narrower than nothing in particular here, but a denied
 * actor (outside the project entirely) would already 404 on the page itself, so in practice this is
 * reachable by anyone who can see the page; the server's `NOT_FOUND` still shows in `ErrorAlert` if
 * that ever changes.
 */
export function WorkItemTags({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useActionRunner();
  const [editing, setEditing] = useState(false);

  if (!editing) {
    return (
      <div className="flex flex-col gap-1.5">
        {item.tags.length === 0 ? (
          <p className="text-sm text-muted-foreground">No tags.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <span key={t.id} style={{ backgroundColor: t.color }} className="rounded-full px-2.5 py-1 text-xs text-white">
                {t.name}
              </span>
            ))}
          </div>
        )}
        <Button type="button" variant="outline" className="w-fit" onClick={() => setEditing(true)}>
          Edit tags
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <TagInput
        workspaceId={item.workspaceId}
        value={item.tags}
        disabled={submitting}
        onChange={(names) => run(() => setItemTagsAction({ workItemId: item.id, names }))}
      />
      <Button type="button" variant="outline" className="w-fit" disabled={submitting} onClick={() => setEditing(false)}>
        Done
      </Button>
      <ErrorAlert error={error} />
    </div>
  );
}

/**
 * Original/current estimate, days worked, the over-estimate badge, and a Re-estimate toggle (Task
 * 4.7). Rendered unconditionally regardless of the actor's role (same choice as the other controls
 * on this page): `workItem.reEstimate` is narrower than `project.view`, so a denied actor sees the
 * form but gets the server's `VALIDATION`/`NOT_FOUND` in `ErrorAlert`.
 */
export function WorkItemEstimatePanel({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useActionRunner();
  const [reEstimating, setReEstimating] = useState(false);
  const [newEstimateDays, setNewEstimateDays] = useState(item.estimateDays);
  const [reason, setReason] = useState("");

  return (
    <div className="flex flex-col gap-3">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-muted-foreground">Original estimate</dt>
          <dd>{item.originalEstimateDays ?? "-"} days</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Current estimate</dt>
          <dd>{item.estimateDays} days</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Days worked</dt>
          <dd>{item.daysWorked}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Over estimate</dt>
          <dd>
            {item.overEstimate ? (
              <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive">Over estimate</span>
            ) : (
              "No"
            )}
          </dd>
        </div>
      </dl>

      {!reEstimating ? (
        <Button type="button" variant="outline" className="w-fit" onClick={() => setReEstimating(true)}>
          Re-estimate
        </Button>
      ) : (
        <form
          className="flex flex-col gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const result = await run(() =>
              reEstimateAction({ workItemId: item.id, newEstimateDays, reason }),
            );
            if (result.ok) {
              setReEstimating(false);
              setReason("");
            }
          }}
        >
          <label className="flex flex-col gap-1 text-sm">
            New estimate (days)
            <input
              type="number"
              step={0.5}
              min={0.5}
              max={60}
              className={INPUT_CLASS}
              value={newEstimateDays}
              onChange={(e) => setNewEstimateDays(Number(e.target.value))}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Reason
            <textarea className={INPUT_CLASS} value={reason} onChange={(e) => setReason(e.target.value)} />
          </label>
          <div className="flex gap-2">
            <Button type="submit" disabled={submitting}>
              Save
            </Button>
            <Button type="button" variant="outline" disabled={submitting} onClick={() => setReEstimating(false)}>
              Cancel
            </Button>
          </div>
          <ErrorAlert error={error} />
        </form>
      )}
    </div>
  );
}

/** One row per `plan_entries` row in a submitted plan, ordered by date then member name. */
export function WorkItemDailyLog({ entries }: { entries: WorkItemDetail["dailyLog"] }) {
  if (entries.length === 0) return <p className="text-sm text-muted-foreground">No submitted plans yet.</p>;
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="px-3 py-2 font-medium">Date</th>
          <th className="px-3 py-2 font-medium">Member</th>
          <th className="px-3 py-2 font-medium">Today&apos;s note</th>
          <th className="px-3 py-2 font-medium">EOD status</th>
          <th className="px-3 py-2 font-medium">EOD note</th>
          <th className="px-3 py-2 font-medium">Completed</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, i) => (
          // No stable row id (one row per plan_entries row, not fetched by id); the (date, member) pair is unique per item.
          <tr key={`${entry.date}-${entry.memberName}-${i}`} className="border-b align-top">
            <td className="px-3 py-2">{entry.date}</td>
            <td className="px-3 py-2">{entry.memberName}</td>
            <td className="px-3 py-2">{entry.todayNote ?? "-"}</td>
            <td className="px-3 py-2">{entry.eodStatus}</td>
            <td className="px-3 py-2">{entry.eodNote ?? "-"}</td>
            <td className="px-3 py-2">{entry.itemCompleted ? "Yes" : "No"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Add-note box: a comment/progress kind toggle and a body textarea (Task 4.7). Rendered
 * unconditionally with respect to the actor's role, like the other controls on this page.
 */
export function WorkItemAddNote({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useActionRunner();
  const [kind, setKind] = useState<"comment" | "progress">("comment");
  const [body, setBody] = useState("");

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const result = await run(() => addNoteAction({ workItemId: item.id, kind, body }));
        if (result.ok) setBody("");
      }}
    >
      <label className="flex flex-col gap-1 text-sm">
        Kind
        <select className={INPUT_CLASS} value={kind} onChange={(e) => setKind(e.target.value as "comment" | "progress")}>
          <option value="comment">Comment</option>
          <option value="progress">Progress</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Note
        <textarea className={INPUT_CLASS} value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      <Button type="submit" disabled={submitting} className="w-fit">
        Add note
      </Button>
      <ErrorAlert error={error} />
    </form>
  );
}

/** One note row, with a delete (×) affordance (Task 4.7). Shown for every note; the server's `VALIDATION`/`NOT_FOUND` gates it (permanent-history notes, or a non-author/lead/admin actor). */
function WorkItemNoteItem({ note }: { note: WorkItemDetail["notes"][number] }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <li className="rounded-lg border border-border p-3 text-sm">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-medium uppercase">{note.kind}</span>
        <span className="flex items-center gap-2">
          {note.authorName} · {note.createdAt.toLocaleString()}
          <button
            type="button"
            aria-label="Delete note"
            disabled={submitting}
            onClick={() => run(() => deleteNoteAction({ noteId: note.id }))}
            className="text-muted-foreground hover:text-destructive"
          >
            ×
          </button>
        </span>
      </div>
      <p className="mt-1 whitespace-pre-wrap">{note.body}</p>
      {(note.oldEstimateDays !== null || note.newEstimateDays !== null) && (
        <p className="mt-1 text-xs text-muted-foreground">
          {note.oldEstimateDays} → {note.newEstimateDays} days
        </p>
      )}
      <ErrorAlert error={error} />
    </li>
  );
}

/** Newest first. */
export function WorkItemNotes({ notes }: { notes: WorkItemDetail["notes"] }) {
  if (notes.length === 0) return <p className="text-sm text-muted-foreground">No notes yet.</p>;
  return (
    <ul className="flex flex-col gap-3">
      {notes.map((note) => (
        <WorkItemNoteItem key={note.id} note={note} />
      ))}
    </ul>
  );
}

/**
 * The full detail page layout (R10: Task 4.4 built the read-only shell; this task (4.5) adds the
 * quick status/assignee change and cancel/un-cancel controls below the header; 4.6-4.8 extend this
 * same file further with edit, delete, re-estimate, the add-note box and the tag input; Task 6.4
 * adds the "Blockers" section below).
 */
export function WorkItemDetailView({ item, members }: { item: WorkItemDetail; members: ActiveProjectMember[] }) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <WorkItemHeader item={item} />
      <WorkItemEditForm item={item} />

      <section className="flex flex-wrap items-start gap-6">
        <WorkItemStatusControls item={item} />
        <WorkItemAssigneeControl item={item} members={members} />
        <WorkItemCancelControls item={item} />
        <WorkItemDeleteControl item={item} />
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Tags</h2>
        <WorkItemTags item={item} />
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Blockers</h2>
        <RaiseBlockerDialog workItemId={item.id} />
        <BlockerList blockers={item.blockers} />
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Estimate</h2>
        <WorkItemEstimatePanel item={item} />
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Daily log</h2>
        <WorkItemDailyLog entries={item.dailyLog} />
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Notes</h2>
        <WorkItemAddNote item={item} />
        <WorkItemNotes notes={item.notes} />
      </section>
    </div>
  );
}
