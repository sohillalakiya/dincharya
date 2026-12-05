"use client";

import { FilterXIcon, InboxIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { TagInput } from "@/components/tag-input";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  OverEstimateBadge,
  PRIORITY_LABELS,
  PRIORITY_OPTIONS,
  PriorityBadge,
  STATUS_LABELS,
  STATUS_OPTIONS,
  StatusBadge,
  TagBadge,
  TYPE_LABELS,
  TYPE_OPTIONS,
  TypeBadge,
} from "@/components/work-items/work-item-badges";
import { workItemLink } from "@/lib/links";
import { TAG_COLORS } from "@/lib/tags";
import { useAction } from "@/lib/use-action";
import { setItemTagsAction } from "@/server/actions/tags";
import { createWorkItemAction } from "@/server/actions/work-items";
import type { ActiveProjectMember, ProjectTag, WorkItemListRow } from "@/server/queries/work-items";

/** The search params the filters write; any of them present means the list is filtered. */
const FILTER_PARAMS = ["type", "status", "priority", "assigneeId", "tagIds", "overEstimateOnly"] as const;

function ErrorAlert({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
      {error}
    </p>
  );
}

/** A label above a native select, tied by id (the select sits in a wrapper, so the label can't just wrap it). */
function SelectField({
  label,
  value,
  onChange,
  children,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </Label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)} className={className ?? "w-full"}>
        {children}
      </NativeSelect>
    </div>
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
  // A transition, so the spinner shows until the filtered list has arrived.
  const [pending, startTransition] = useTransition();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    startTransition(() => router.push(`${pathname}?${params.toString()}`));
  }

  function toggleTag(tagId: string, checked: boolean) {
    const current = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));
    if (checked) current.add(tagId);
    else current.delete(tagId);
    setParam("tagIds", Array.from(current).join(","));
  }

  const selectedTagIds = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));
  const filtered = FILTER_PARAMS.some((p) => searchParams.has(p));

  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <SelectField label="Type" value={searchParams.get("type") ?? ""} onChange={(v) => setParam("type", v)}>
            <NativeSelectOption value="">All</NativeSelectOption>
            {TYPE_OPTIONS.map((t) => (
              <NativeSelectOption key={t} value={t}>
                {TYPE_LABELS[t]}
              </NativeSelectOption>
            ))}
          </SelectField>
          <SelectField label="Status" value={searchParams.get("status") ?? ""} onChange={(v) => setParam("status", v)}>
            <NativeSelectOption value="">Open and in progress</NativeSelectOption>
            {STATUS_OPTIONS.map((s) => (
              <NativeSelectOption key={s} value={s}>
                {STATUS_LABELS[s]}
              </NativeSelectOption>
            ))}
          </SelectField>
          <SelectField label="Priority" value={searchParams.get("priority") ?? ""} onChange={(v) => setParam("priority", v)}>
            <NativeSelectOption value="">All</NativeSelectOption>
            {PRIORITY_OPTIONS.map((p) => (
              <NativeSelectOption key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </NativeSelectOption>
            ))}
          </SelectField>
          <SelectField label="Assignee" value={searchParams.get("assigneeId") ?? ""} onChange={(v) => setParam("assigneeId", v)}>
            <NativeSelectOption value="">All</NativeSelectOption>
            {members.map((m) => (
              <NativeSelectOption key={m.userId} value={m.userId}>
                {m.name}
              </NativeSelectOption>
            ))}
          </SelectField>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {tags.length > 0 && (
              <fieldset className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <legend className="float-left mr-1 text-xs font-medium text-muted-foreground">Tags</legend>
                {tags.map((t) => (
                  <label key={t.id} className="flex cursor-pointer items-center gap-1.5 text-sm">
                    <input
                      type="checkbox"
                      className="size-4 accent-primary"
                      checked={selectedTagIds.has(t.id)}
                      onChange={(e) => toggleTag(t.id, e.target.checked)}
                    />
                    <span aria-hidden="true" style={{ backgroundColor: t.color }} className="size-2 rounded-full" />
                    {t.name}
                  </label>
                ))}
              </fieldset>
            )}
            <label className="flex cursor-pointer items-center gap-1.5 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={searchParams.get("overEstimateOnly") === "1"}
                onChange={(e) => setParam("overEstimateOnly", e.target.checked ? "1" : "")}
              />
              Over estimate only
            </label>
          </div>
          <div className="flex items-center gap-2">
            {pending && <Spinner className="text-muted-foreground" />}
            {filtered && (
              <Link href={pathname} className={buttonVariants({ variant: "ghost", size: "sm" })}>
                <FilterXIcon aria-hidden="true" />
                Clear filters
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * "New work item" button opening the create form in a dialog (screens.md: type, title, description,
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
  const { run, submitting, error, clearError } = useAction();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<(typeof TYPE_OPTIONS)[number]>("task");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<(typeof PRIORITY_OPTIONS)[number]>("medium");
  const [estimateDays, setEstimateDays] = useState("1");
  const [assigneeId, setAssigneeId] = useState("");
  const [tagNames, setTagNames] = useState<string[]>([]);
  const ids = { type: useId(), title: useId(), description: useId(), estimate: useId(), priority: useId(), assignee: useId(), tags: useId() };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(
      () =>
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
      { success: "Work item created" },
    );
    if (!result.ok) return;
    // The item exists now, so the dialog closes even if tagging fails (its error toast still shows):
    // submitting again would create a duplicate.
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

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (submitting) return;
        setOpen(next);
        if (!next) clearError();
      }}
    >
      <DialogTrigger render={<Button type="button" />}>
        <PlusIcon aria-hidden="true" />
        New work item
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        {/* The title sits inside the form so the form is the one element holding everything (tests find it by its "New work item" text). */}
        <form onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>New work item</DialogTitle>
            <DialogDescription>It starts open, in this project&apos;s list and on the board once someone plans it.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor={ids.type}>Type</Label>
              <NativeSelect
                id={ids.type}
                className="w-full"
                value={type}
                onChange={(e) => setType(e.target.value as (typeof TYPE_OPTIONS)[number])}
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
                onChange={(e) => setPriority(e.target.value as (typeof PRIORITY_OPTIONS)[number])}
              >
                {PRIORITY_OPTIONS.map((p) => (
                  <NativeSelectOption key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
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
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-24"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor={ids.estimate}>Estimate (days)</Label>
              <Input
                id={ids.estimate}
                required
                type="number"
                min={0.5}
                max={60}
                step={0.5}
                value={estimateDays}
                onChange={(e) => setEstimateDays(e.target.value)}
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={ids.assignee}>Assignee</Label>
              <NativeSelect id={ids.assignee} className="w-full" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
                <NativeSelectOption value="">Unassigned</NativeSelectOption>
                {members.map((m) => (
                  <NativeSelectOption key={m.userId} value={m.userId}>
                    {m.name}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.tags}>Tags</Label>
            <TagInput
              id={ids.tags}
              workspaceId={workspaceId}
              value={tagNames.map((name) => ({ id: name, name, color: TAG_COLORS[0] }))}
              onChange={setTagNames}
            />
          </div>
          <ErrorAlert error={error} />
          <DialogFooter>
            <Button type="button" variant="outline" disabled={submitting} onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              Create
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Columns per screens.md: number, title, tags, type, priority, status, assignee, estimate, days worked, over-estimate badge. */
export function WorkItemsTable({
  items,
  wsSlug,
  projectKey,
  filtered,
}: {
  items: WorkItemListRow[];
  wsSlug: string;
  projectKey: string;
  /** Whether any filter is set, to word the empty state. */
  filtered: boolean;
}) {
  if (items.length === 0) {
    return (
      <Card>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>No work items</EmptyTitle>
            <EmptyDescription>
              {filtered
                ? "No work items match these filters."
                : "Nothing is open or in progress. Create one with New work item, or show done and cancelled items with the Status filter."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
    );
  }

  return (
    <Card className="py-0">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="w-20 pl-4">Number</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Assignee</TableHead>
            <TableHead className="text-right">Estimate</TableHead>
            <TableHead className="text-right">Days worked</TableHead>
            <TableHead className="pr-4">Tags</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => {
            const href = workItemLink(wsSlug, projectKey, item.number);
            return (
              <TableRow key={item.id}>
                <TableCell className="pl-4 font-mono text-xs text-muted-foreground">
                  <Link href={href} className="hover:text-foreground hover:underline">
                    {projectKey}-{item.number}
                  </Link>
                </TableCell>
                <TableCell className="max-w-80 whitespace-normal">
                  <Link href={href} className="font-medium hover:underline">
                    {item.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <TypeBadge type={item.type} />
                </TableCell>
                <TableCell>
                  <PriorityBadge priority={item.priority} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={item.status} />
                </TableCell>
                <TableCell className={item.assigneeName ? undefined : "text-muted-foreground"}>
                  {item.assigneeName ?? "Unassigned"}
                </TableCell>
                <TableCell className="text-right tabular-nums">{item.estimateDays}d</TableCell>
                <TableCell className="text-right tabular-nums">
                  <div className="flex items-center justify-end gap-2">
                    {item.overEstimate && <OverEstimateBadge />}
                    {item.daysWorked}d
                  </div>
                </TableCell>
                <TableCell className="pr-4">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((t) => (
                      <TagBadge key={t.id} name={t.name} color={t.color} />
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Card>
  );
}
