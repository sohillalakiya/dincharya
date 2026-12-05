"use client";

import { CheckIcon, PencilIcon, PlayIcon, RotateCcwIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { BlockerList } from "@/components/blockers/blocker-list";
import { RaiseBlockerDialog } from "@/components/blockers/raise-blocker-dialog";
import { ConfirmAction } from "@/components/confirm-action";
import { PageContainer } from "@/components/page-header";
import { TagInput } from "@/components/tag-input";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  humanize,
  OverEstimateBadge,
  PRIORITY_LABELS,
  PRIORITY_OPTIONS,
  PriorityBadge,
  StatusBadge,
  TagBadge,
  TYPE_LABELS,
  TYPE_OPTIONS,
  TypeBadge,
} from "@/components/work-items/work-item-badges";
import { formatDateTime } from "@/lib/format";
import { formatDay } from "@/lib/format";
import { TAG_COLORS } from "@/lib/tags";
import { useAction } from "@/lib/use-action";
import { cn } from "@/lib/utils";
import { setItemTagsAction } from "@/server/actions/tags";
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
import type { ActiveProjectMember, WorkItemDetail } from "@/server/queries/work-items";
import type { WorkItemPermissions } from "@/server/work-item-permissions";

/** "1 day", "1.5 days", "3 days". */
function daysLabel(days: number): string {
  return `${days} ${days === 1 ? "day" : "days"}`;
}

function ErrorAlert({ error, className }: { error: string | null; className?: string }) {
  if (!error) return null;
  return (
    <p role="alert" className={cn("border-l-2 border-destructive py-1 pl-3 text-sm text-destructive", className)}>
      {error}
    </p>
  );
}

/** Column heads of a ruled table: small tracked capitals, no fill. */
const HEAD = "text-[0.6875rem] font-bold tracking-[0.12em] text-muted-foreground uppercase";

/** A column of sections, each set off from the next by space and a hairline. */
const COLUMN = "flex flex-col divide-y [&>section]:py-8 [&>section:first-child]:pt-0 [&>section:last-child]:pb-0";

/**
 * One page section: a `<section>` with an `<h2>` (tests find sections by heading), any actions beside
 * it, then the content. No box: a column of them is ruled apart (`COLUMN`).
 */
function Section({
  title,
  action,
  className,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  // No aria-labelledby: a labelled section would also match `getByLabel("Description")`, which must
  // find only the raise-blocker dialog's field.
  return (
    <section className={cn("flex flex-col gap-3", className)}>
      <div className="flex min-h-7 flex-wrap items-end justify-between gap-2">
        <h2 className="text-lg leading-tight font-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/**
 * Edit dialog for title/description/type/priority (Task 4.6). Always rendered regardless of the
 * actor's role (same choice as the cancel/un-cancel controls): `workItem.edit` is narrower than
 * `project.view`, so a denied actor sees the form but gets the server's `NOT_FOUND` in `ErrorAlert`.
 */
function WorkItemEditDialog({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error, clearError } = useAction();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description);
  const [type, setType] = useState<WorkItemDetail["type"]>(item.type);
  const [priority, setPriority] = useState<WorkItemDetail["priority"]>(item.priority);
  const ids = { title: useId(), description: useId(), type: useId(), priority: useId() };

  function onOpenChange(next: boolean) {
    if (submitting) return;
    // Start every edit from the item as it is now, not from an abandoned earlier draft.
    if (next) {
      setTitle(item.title);
      setDescription(item.description);
      setType(item.type);
      setPriority(item.priority);
      clearError();
    }
    setOpen(next);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={<Button type="button" variant="outline" size="sm" />}>
        <PencilIcon aria-hidden="true" />
        Edit
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <form
          className="grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const result = await run(() => updateWorkItemAction({ id: item.id, title, description, type, priority }), {
              success: "Work item updated",
            });
            if (result.ok) setOpen(false);
          }}
        >
          <DialogHeader>
            <DialogTitle>Edit work item</DialogTitle>
            <DialogDescription>Change the title, description, type or priority.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.title}>Title</Label>
            <Input id={ids.title} required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.description}>Description</Label>
            <Textarea
              id={ids.description}
              required
              maxLength={10000}
              className="min-h-28"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor={ids.type}>Type</Label>
              <NativeSelect
                id={ids.type}
                className="w-full"
                value={type}
                onChange={(e) => setType(e.target.value as WorkItemDetail["type"])}
              >
                {TYPE_OPTIONS.map((t) => (
                  <NativeSelectOption key={t} value={t}>
                    {TYPE_LABELS[t]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={ids.priority}>Priority</Label>
              <NativeSelect
                id={ids.priority}
                className="w-full"
                value={priority}
                onChange={(e) => setPriority(e.target.value as WorkItemDetail["priority"])}
              >
                {PRIORITY_OPTIONS.map((p) => (
                  <NativeSelectOption key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
          <ErrorAlert error={error} />
          <DialogFooter>
            <Button type="button" variant="outline" disabled={submitting} onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * The header's action row. Status buttons follow the current status only: "Start" and "Mark done"
 * from `open`; "Mark done" from `in_progress`; "Reopen" only from `done` (never offered otherwise,
 * per the brief); none once `cancelled` (un-cancel first).
 *
 * Cancel / Un-cancel and Delete are rendered regardless of the actor's role: `workItem.edit` is
 * narrower than `project.view` (reporter/leads/WS admins/Super Admin only), and whether the item has
 * plan entries (which blocks Delete, per screens.md) isn't known client-side either, so a denied
 * actor gets the server's `NOT_FOUND`/`CONFLICT` as a toast and in the `ErrorAlert` instead of a
 * hidden button. Cancel and Delete ask first (ConfirmAction); the rest are easy to undo.
 */
function WorkItemActions({
  item,
  itemKey,
  listHref,
  canEdit,
  canDelete,
}: {
  item: WorkItemDetail;
  itemKey: string;
  listHref: string;
  canEdit: boolean;
  canDelete: boolean;
}) {
  const { run, submitting, error } = useAction();
  const router = useRouter();
  // Which button started the running action, so only that one shows the spinner.
  const [pending, setPending] = useState<string | null>(null);

  async function act(key: string, action: Parameters<typeof run>[0], success: string) {
    setPending(key);
    try {
      return await run(action, { success });
    } finally {
      setPending(null);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <div className="flex flex-wrap items-center gap-2">
        {canEdit && <WorkItemEditDialog item={item} />}
        {item.status === "open" && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={submitting}
            loading={pending === "start"}
            onClick={() => act("start", () => changeStatusAction({ id: item.id, to: "in_progress" }), "Work item started")}
          >
            {pending !== "start" && <PlayIcon aria-hidden="true" />}
            Start
          </Button>
        )}
        {(item.status === "open" || item.status === "in_progress") && (
          <Button
            type="button"
            size="sm"
            disabled={submitting}
            loading={pending === "done"}
            onClick={() => act("done", () => changeStatusAction({ id: item.id, to: "done" }), "Marked done")}
          >
            {pending !== "done" && <CheckIcon aria-hidden="true" />}
            Mark done
          </Button>
        )}
        {item.status === "done" && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={submitting}
            loading={pending === "reopen"}
            onClick={() => act("reopen", () => changeStatusAction({ id: item.id, to: "reopen" }), "Work item reopened")}
          >
            {pending !== "reopen" && <RotateCcwIcon aria-hidden="true" />}
            Reopen
          </Button>
        )}
        {!canEdit ? null : item.status === "cancelled" ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={submitting}
            loading={pending === "uncancel"}
            onClick={() => act("uncancel", () => uncancelWorkItemAction({ id: item.id }), "Work item un-cancelled")}
          >
            Un-cancel
          </Button>
        ) : (
          <ConfirmAction
            label="Cancel"
            confirmLabel="Cancel work item"
            title={`Cancel ${itemKey}?`}
            description="It drops out of the open work items. You can un-cancel it later."
            variant="outline"
            disabled={submitting}
            onConfirm={() => act("cancel", () => cancelWorkItemAction({ id: item.id }), "Work item cancelled")}
          />
        )}
        {canDelete && (
          <ConfirmAction
            label="Delete"
            title={`Delete ${itemKey}?`}
            description="This can't be undone."
            disabled={submitting}
            onConfirm={async () => {
              setPending("delete");
              try {
                // No refresh: this page's URL 404s once the item is gone, so go to the list instead.
                const result = await run(() => deleteWorkItemAction({ id: item.id }), { success: "Work item deleted", refresh: false });
                if (result.ok) router.push(listHref);
              } finally {
                setPending(null);
              }
            }}
          />
        )}
      </div>
      <ErrorAlert error={error} />
    </div>
  );
}

/** Key, badges and title on the left, the actions on the right; the description follows in its own section. */
function WorkItemHeader({
  item,
  itemKey,
  listHref,
  canEdit,
  canDelete,
}: {
  item: WorkItemDetail;
  itemKey: string;
  listHref: string;
  canEdit: boolean;
  canDelete: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm text-muted-foreground">{itemKey}</span>
          <StatusBadge status={item.status} />
          <TypeBadge type={item.type} />
          <PriorityBadge priority={item.priority} />
          {item.overEstimate && <OverEstimateBadge />}
        </div>
        <h1 className="text-2xl font-semibold tracking-tight break-words">
          {item.title} <span className="font-mono text-lg font-normal text-muted-foreground">#{item.number}</span>
        </h1>
        <p className="text-sm text-muted-foreground">
          Reported by {item.reporterName} · {item.assigneeName ? `Assigned to ${item.assigneeName}` : "Unassigned"}
        </p>
      </div>
      <WorkItemActions item={item} itemKey={itemKey} listHref={listHref} canEdit={canEdit} canDelete={canDelete} />
    </div>
  );
}

/**
 * Assignee quick-change: a select of the project's active members (reusing
 * `listActiveProjectMembers`, Task 4.4), submitting on change. Renders for every viewer of this page
 * regardless of role — `workItem.assign` is "any project member", the same rule as the page's own
 * `project.view`, so every viewer who can reach the detail page can already use it.
 */
function WorkItemDetailsSection({ item, members }: { item: WorkItemDetail; members: ActiveProjectMember[] }) {
  const { run, submitting, error } = useAction();
  // Local so the select shows the choice at once; put back if the server refuses it.
  const [assigneeId, setAssigneeId] = useState(item.assigneeId ?? "");
  const id = useId();

  async function changeAssignee(next: string) {
    const previous = assigneeId;
    setAssigneeId(next);
    const result = await run(() => changeAssigneeAction({ id: item.id, assigneeId: next || null }), {
      success: next ? "Assignee changed" : "Unassigned",
    });
    if (!result.ok) setAssigneeId(previous);
  }

  return (
    <Section title="Details">
      <div className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor={id}>Assignee</Label>
          <NativeSelect id={id} className="w-full" value={assigneeId} disabled={submitting} onChange={(e) => changeAssignee(e.target.value)}>
            <NativeSelectOption value="">Unassigned</NativeSelectOption>
            {members.map((m) => (
              <NativeSelectOption key={m.userId} value={m.userId}>
                {m.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <ErrorAlert error={error} />
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-muted-foreground">Reporter</dt>
          <dd>{item.reporterName}</dd>
          <dt className="text-muted-foreground">Type</dt>
          <dd>{TYPE_LABELS[item.type]}</dd>
          <dt className="text-muted-foreground">Priority</dt>
          <dd>{PRIORITY_LABELS[item.priority]}</dd>
        </dl>
      </div>
    </Section>
  );
}

/**
 * Coloured tag badges, with an "Edit tags" toggle to a `TagInput` (Task 4.8). Rendered
 * unconditionally with respect to the actor's role (same choice as every other control on this
 * page): `workItem.tag` is "any project member", but a denied actor (outside the project entirely)
 * would already 404 on the page itself, so in practice this is reachable by anyone who can see the
 * page; the server's `NOT_FOUND` still shows in `ErrorAlert` if that ever changes.
 */
function WorkItemTags({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useAction();
  const [editing, setEditing] = useState(false);
  // The names being edited, kept here so a change shows at once instead of after the page refresh.
  const [names, setNames] = useState<string[]>([]);

  function toggleEditing() {
    if (!editing) setNames(item.tags.map((t) => t.name));
    setEditing(!editing);
  }

  async function save(next: string[]) {
    const previous = names;
    setNames(next);
    const result = await run(() => setItemTagsAction({ workItemId: item.id, names: next }), { success: "Tags updated" });
    if (!result.ok) setNames(previous);
  }

  // New names have no tag (or colour) until the server creates them: show them in the default colour.
  const editedTags = names.map(
    (name) => item.tags.find((t) => t.name.toLowerCase() === name.toLowerCase()) ?? { id: name, name, color: TAG_COLORS[0] },
  );

  return (
    <Section
      title="Tags"
      action={
        <Button type="button" variant="ghost" size="sm" disabled={submitting} onClick={toggleEditing}>
          {editing ? "Done" : "Edit tags"}
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        {editing ? (
          <TagInput workspaceId={item.workspaceId} value={editedTags} busy={submitting} onChange={save} />
        ) : item.tags.length === 0 ? (
          <p className="text-sm text-muted-foreground">No tags.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <TagBadge key={t.id} name={t.name} color={t.color} />
            ))}
          </div>
        )}
        <ErrorAlert error={error} />
      </div>
    </Section>
  );
}

/**
 * Re-estimate dialog (Task 4.7). Rendered regardless of the actor's role (same choice as the other
 * controls on this page): `workItem.reEstimate` is narrower than `project.view`, so a denied actor
 * sees the form but gets the server's `VALIDATION`/`NOT_FOUND` in `ErrorAlert`.
 */
function ReEstimateDialog({ item, itemKey }: { item: WorkItemDetail; itemKey: string }) {
  const { run, submitting, error, clearError } = useAction();
  const [open, setOpen] = useState(false);
  const [newEstimateDays, setNewEstimateDays] = useState(String(item.estimateDays));
  const [reason, setReason] = useState("");
  const ids = { estimate: useId(), reason: useId() };

  function onOpenChange(next: boolean) {
    if (submitting) return;
    if (next) {
      setNewEstimateDays(String(item.estimateDays));
      clearError();
    }
    setOpen(next);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={<Button type="button" variant="outline" size="sm" />}>Re-estimate</DialogTrigger>
      <DialogContent>
        <form
          className="grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const result = await run(
              () => reEstimateAction({ workItemId: item.id, newEstimateDays: Number(newEstimateDays), reason }),
              { success: "Estimate updated" },
            );
            if (result.ok) {
              setOpen(false);
              setReason("");
            }
          }}
        >
          <DialogHeader>
            <DialogTitle>Change the estimate of {itemKey}</DialogTitle>
            <DialogDescription>
              Now {daysLabel(item.estimateDays)}. The reason is kept in the notes with the old and new estimate.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.estimate}>New estimate (days)</Label>
            <Input
              id={ids.estimate}
              type="number"
              step={0.5}
              min={0.5}
              max={60}
              required
              value={newEstimateDays}
              onChange={(e) => setNewEstimateDays(e.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.reason}>Reason</Label>
            <Textarea id={ids.reason} required maxLength={1000} value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
          <ErrorAlert error={error} />
          <DialogFooter>
            <Button type="button" variant="outline" disabled={submitting} onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Original/current estimate, days worked against the estimate, and the over-estimate badge. */
function WorkItemEstimatePanel({ item, itemKey, canReEstimate }: { item: WorkItemDetail; itemKey: string; canReEstimate: boolean }) {
  const used = item.estimateDays > 0 ? Math.min(100, (item.daysWorked / item.estimateDays) * 100) : 0;

  return (
    <Section title="Estimate" action={canReEstimate ? <ReEstimateDialog item={item} itemKey={itemKey} /> : undefined}>
      <div className="flex flex-col gap-4">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt className="text-muted-foreground">Original estimate</dt>
            <dd className="font-medium tabular-nums">{item.originalEstimateDays === null ? "-" : daysLabel(item.originalEstimateDays)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Current estimate</dt>
            <dd className="font-medium tabular-nums">{daysLabel(item.estimateDays)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Days worked</dt>
            <dd className="font-medium tabular-nums">{item.daysWorked}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Over estimate</dt>
            <dd>{item.overEstimate ? <OverEstimateBadge /> : <span className="font-medium">No</span>}</dd>
          </div>
        </dl>
        {/* Visual only: the numbers above say the same thing. */}
        <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className={cn("h-full rounded-full", item.overEstimate ? "bg-destructive" : "bg-primary")}
            style={{ width: `${item.overEstimate ? 100 : used}%` }}
          />
        </div>
      </div>
    </Section>
  );
}

/** One row per `plan_entries` row in a submitted plan, ordered by date then member name. */
function WorkItemDailyLog({ entries }: { entries: WorkItemDetail["dailyLog"] }) {
  if (entries.length === 0) return <p className="text-sm text-muted-foreground">No submitted plans yet.</p>;
  return (
    <Table className="border-t-2 border-rule-strong">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={cn(HEAD, "pl-0")}>Date</TableHead>
          <TableHead className={HEAD}>Member</TableHead>
          <TableHead className={HEAD}>Today&apos;s note</TableHead>
          <TableHead className={HEAD}>EOD status</TableHead>
          <TableHead className={HEAD}>EOD note</TableHead>
          <TableHead className={cn(HEAD, "pr-0")}>Completed</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map((entry, i) => (
          // No stable row id (one row per plan_entries row, not fetched by id); the (date, member) pair is unique per item.
          <TableRow key={`${entry.date}-${entry.memberName}-${i}`} className="align-top">
            <TableCell className="pl-0 whitespace-nowrap tabular-nums">{formatDay(entry.date)}</TableCell>
            <TableCell>{entry.memberName}</TableCell>
            <TableCell className="min-w-40 whitespace-normal">{entry.todayNote ?? "-"}</TableCell>
            <TableCell>
              <Badge variant="outline">{humanize(entry.eodStatus)}</Badge>
            </TableCell>
            <TableCell className="min-w-40 whitespace-normal">{entry.eodNote ?? "-"}</TableCell>
            <TableCell className="pr-0">{entry.itemCompleted ? "Yes" : "No"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/**
 * Add-note box: a comment/progress kind select and a body textarea (Task 4.7). Rendered
 * unconditionally with respect to the actor's role, like the other controls on this page.
 */
function WorkItemAddNote({ item }: { item: WorkItemDetail }) {
  const { run, submitting, error } = useAction();
  const [kind, setKind] = useState<"comment" | "progress">("comment");
  const [body, setBody] = useState("");
  const ids = { kind: useId(), body: useId() };

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        const result = await run(() => addNoteAction({ workItemId: item.id, kind, body }), { success: "Note added" });
        if (result.ok) setBody("");
      }}
    >
      <div className="grid gap-1.5">
        <Label htmlFor={ids.body}>Note</Label>
        <Textarea
          id={ids.body}
          required
          maxLength={5000}
          placeholder="Share progress or leave a comment"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-2">
          <Label htmlFor={ids.kind} className="text-muted-foreground">
            Kind
          </Label>
          <NativeSelect id={ids.kind} size="sm" value={kind} onChange={(e) => setKind(e.target.value as "comment" | "progress")}>
            <NativeSelectOption value="comment">Comment</NativeSelectOption>
            <NativeSelectOption value="progress">Progress</NativeSelectOption>
          </NativeSelect>
        </div>
        <Button type="submit" loading={submitting}>
          Add note
        </Button>
      </div>
      <ErrorAlert error={error} />
    </form>
  );
}

/**
 * One note, with a delete button that asks first (Task 4.7). Shown for every note; the server's
 * `VALIDATION`/`NOT_FOUND` gates it (permanent-history notes, or a non-author/lead/admin actor).
 */
function WorkItemNoteItem({
  note,
  timezone,
  canDelete,
}: {
  note: WorkItemDetail["notes"][number];
  timezone: string;
  canDelete: boolean;
}) {
  const { run, submitting, error } = useAction();
  const [confirming, setConfirming] = useState(false);

  return (
    <li className="border-b py-3 text-sm">
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="flex min-w-0 items-center gap-2">
          <Badge variant="secondary">{humanize(note.kind)}</Badge>
          <span className="truncate">
            <span className="font-medium text-foreground">{note.authorName}</span> · {formatDateTime(note.createdAt, timezone)}
          </span>
        </span>
        {canDelete && (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Delete note"
            disabled={submitting}
            onClick={() => setConfirming(true)}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2Icon aria-hidden="true" />
          </Button>
        )}
      </div>
      <p className="mt-2 whitespace-pre-wrap">{note.body}</p>
      {(note.oldEstimateDays !== null || note.newEstimateDays !== null) && (
        <p className="mt-1 text-xs text-muted-foreground">
          {note.oldEstimateDays} → {note.newEstimateDays === null ? "-" : daysLabel(note.newEstimateDays)}
        </p>
      )}
      <ErrorAlert error={error} className="mt-2" />
      <AlertDialog open={confirming} onOpenChange={(next) => !submitting && setConfirming(next)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this note?</AlertDialogTitle>
            <AlertDialogDescription>It is removed for everyone. This can&apos;t be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={submitting}>Cancel</AlertDialogCancel>
            <Button
              type="button"
              variant="destructive"
              loading={submitting}
              onClick={async () => {
                await run(() => deleteNoteAction({ noteId: note.id }), { success: "Note deleted" });
                setConfirming(false);
              }}
            >
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  );
}

/** Newest first. */
function WorkItemNotes({
  notes,
  timezone,
  deletableIds,
}: {
  notes: WorkItemDetail["notes"];
  timezone: string;
  deletableIds: string[];
}) {
  if (notes.length === 0) return <p className="text-sm text-muted-foreground">No notes yet.</p>;
  return (
    <ul className="flex flex-col border-t">
      {notes.map((note) => (
        <WorkItemNoteItem key={note.id} note={note} timezone={timezone} canDelete={deletableIds.includes(note.id)} />
      ))}
    </ul>
  );
}

/**
 * The full detail page (R10): a header with the badges and actions, then the main column
 * (description, blockers, daily log, notes) beside a side column (details, estimate, tags).
 */
export function WorkItemDetailView({
  item,
  members,
  wsSlug,
  projectKey,
  timezone,
  permissions,
}: {
  item: WorkItemDetail;
  members: ActiveProjectMember[];
  wsSlug: string;
  projectKey: string;
  /** The workspace's timezone: note and blocker times show in its local time. */
  timezone: string;
  /** What the actor may do here; controls they may not use are hidden (the server checks regardless). */
  permissions: WorkItemPermissions;
}) {
  const itemKey = `${projectKey}-${item.number}`;
  const listHref = `/w/${wsSlug}/p/${projectKey}/work-items`;

  return (
    <PageContainer>
      <WorkItemHeader item={item} itemKey={itemKey} listHref={listHref} canEdit={permissions.edit} canDelete={permissions.delete} />

      <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className={cn(COLUMN, "min-w-0")}>
          <Section title="Description">
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{item.description}</p>
          </Section>

          <Section title="Blockers" action={<RaiseBlockerDialog workItemId={item.id} />}>
            <BlockerList blockers={item.blockers} timezone={timezone} resolvableIds={permissions.resolvableBlockerIds} />
          </Section>

          <Section title="Daily log">
            <WorkItemDailyLog entries={item.dailyLog} />
          </Section>

          <Section title="Notes">
            <div className="flex flex-col gap-5">
              <WorkItemAddNote item={item} />
              <WorkItemNotes notes={item.notes} timezone={timezone} deletableIds={permissions.deletableNoteIds} />
            </div>
          </Section>
        </div>

        {/* Below the main column on narrow screens, so ruled off from it there too. */}
        <div className={cn(COLUMN, "border-t pt-8 lg:border-t-0 lg:pt-0")}>
          <WorkItemDetailsSection item={item} members={members} />
          <WorkItemEstimatePanel item={item} itemKey={itemKey} canReEstimate={permissions.reEstimate} />
          <WorkItemTags item={item} />
        </div>
      </div>
    </PageContainer>
  );
}
