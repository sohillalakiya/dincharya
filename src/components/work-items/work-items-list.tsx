"use client";

import { FormError } from "@/components/register/form-error";
import { ChevronLeftIcon, ChevronRightIcon, FilterXIcon, InboxIcon, PencilIcon, PlusIcon, TagIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { RowMenu } from "@/components/register/row-menu";
import { TagInput } from "@/components/tag-input";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { DeleteWorkItem } from "@/components/work-items/delete-work-item";
import { WorkItemEditDialog } from "@/components/work-items/work-item-edit-dialog";
import { WorkItemTagsDialog } from "@/components/work-items/work-item-tags-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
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
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import {
  NotSubmittedBadge,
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
import { cn } from "@/lib/utils";
import { createWorkItemAction } from "@/server/actions/work-items";
import type { ActiveProjectMember, ProjectTag, WorkItemListRow } from "@/server/queries/work-items";

/** Column heads of a ruled table: small tracked capitals, no fill. */
const HEAD = "text-[0.6875rem] font-bold tracking-[0.12em] text-muted-foreground uppercase [word-spacing:0.2em]";

/** The search params the filters write; any of them present means the list is filtered. */
const FILTER_PARAMS = ["type", "status", "priority", "assigneeId", "tagIds", "overEstimateOnly", "createdFrom", "createdTo"] as const;

function ErrorAlert({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="border-l-2 border-destructive py-1 pl-3 text-sm text-destructive">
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
  wrapperClassName,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
}) {
  const id = useId();
  return (
    <div className={cn("grid min-w-0 gap-1.5", wrapperClassName)}>
      <Label htmlFor={id}>{label}</Label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)} className={className ?? "w-full"}>
        {children}
      </NativeSelect>
    </div>
  );
}

/** A labelled date input for the created-date range (user's call, 2026-12-08). Empty clears that end. */
function DateField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="date" className="w-full sm:w-40" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/** A checkbox printed as a hairline chip, like the Board's tag filter; tinted indigo while checked. */
function FilterChip({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        "flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-sm whitespace-nowrap transition-colors hover:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
        checked ? "border-primary/40 bg-primary/5" : "border-input",
      )}
    >
      <input type="checkbox" className="size-4 accent-primary" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {children}
    </label>
  );
}

/**
 * Type, status, priority, assignee, created-date and tags filters plus "over estimate only", all driven by the
 * URL's search params (no client-side filter state — the page re-reads `filters` on navigation).
 */
export function WorkItemFilters({
  members,
  tags,
  showAssignee = true,
}: {
  members: ActiveProjectMember[];
  tags: ProjectTag[];
  /** False for a plain member, who sees only their own and unassigned items (user's call, 2026-12-08). */
  showAssignee?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // A transition, so the spinner shows until the filtered list has arrived.
  const [pending, startTransition] = useTransition();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    // A narrower list starts again at its first page.
    params.delete("page");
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
    // A plain toolbar, no box: four labelled selects, then the tag chips and "over estimate only".
    <div role="search" aria-label="Filter work items" className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-end sm:gap-x-4">
        <SelectField label="Status" className="w-full sm:w-48" wrapperClassName="col-span-2 sm:col-span-1" value={searchParams.get("status") ?? ""} onChange={(v) => setParam("status", v)}>
          <NativeSelectOption value="">Open and in progress</NativeSelectOption>
          {STATUS_OPTIONS.map((s) => (
            <NativeSelectOption key={s} value={s}>
              {STATUS_LABELS[s]}
            </NativeSelectOption>
          ))}
        </SelectField>
        <SelectField label="Type" className="w-full sm:w-36" value={searchParams.get("type") ?? ""} onChange={(v) => setParam("type", v)}>
          <NativeSelectOption value="">All</NativeSelectOption>
          {TYPE_OPTIONS.map((t) => (
            <NativeSelectOption key={t} value={t}>
              {TYPE_LABELS[t]}
            </NativeSelectOption>
          ))}
        </SelectField>
        <SelectField
          label="Priority"
          className="w-full sm:w-32"
          value={searchParams.get("priority") ?? ""}
          onChange={(v) => setParam("priority", v)}
        >
          <NativeSelectOption value="">All</NativeSelectOption>
          {PRIORITY_OPTIONS.map((p) => (
            <NativeSelectOption key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </NativeSelectOption>
          ))}
        </SelectField>
        {showAssignee && (
          <SelectField
            label="Assignee"
            className="w-full sm:w-44"
            wrapperClassName="col-span-2 sm:col-span-1"
            value={searchParams.get("assigneeId") ?? ""}
            onChange={(v) => setParam("assigneeId", v)}
          >
            <NativeSelectOption value="">All</NativeSelectOption>
            {members.map((m) => (
              <NativeSelectOption key={m.userId} value={m.userId}>
                {m.name}
              </NativeSelectOption>
            ))}
          </SelectField>
        )}
        <DateField label="Created from" value={searchParams.get("createdFrom") ?? ""} onChange={(v) => setParam("createdFrom", v)} />
        <DateField label="Created to" value={searchParams.get("createdTo") ?? ""} onChange={(v) => setParam("createdTo", v)} />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {tags.length > 0 && (
            <fieldset className="m-0 flex min-w-0 flex-wrap items-center gap-1.5 border-0 p-0">
              <legend className="float-left mr-1.5 text-sm font-medium">Tags</legend>
              {tags.map((t) => (
                <FilterChip key={t.id} checked={selectedTagIds.has(t.id)} onChange={(checked) => toggleTag(t.id, checked)}>
                  <span aria-hidden="true" style={{ backgroundColor: t.color }} className="size-2 rounded-full" />
                  {t.name}
                </FilterChip>
              ))}
            </fieldset>
          )}
          {tags.length > 0 && <span aria-hidden="true" className="mx-1.5 hidden h-5 w-px bg-border sm:block" />}
          <FilterChip
            checked={searchParams.get("overEstimateOnly") === "1"}
            onChange={(checked) => setParam("overEstimateOnly", checked ? "1" : "")}
          >
            Over estimate only
          </FilterChip>
        </div>
        <div className="ml-auto flex items-center gap-2 empty:hidden">
          {pending && <Spinner className="text-muted-foreground" />}
          {filtered && (
            <Link href={pathname} className={buttonVariants({ variant: "ghost", size: "sm" })}>
              <FilterXIcon aria-hidden="true" />
              Clear filters
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * "New work item" button opening the create form in a dialog (screens.md: type, title, description,
 * estimate; optional priority, assignee, tags). The tags go with the create request and are saved
 * in the same step as the item.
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
  // Tags are required on create (user's call, 2026-12-08); checked here so the form says so before sending.
  const [tagsError, setTagsError] = useState<string | null>(null);
  const ids = { type: useId(), title: useId(), description: useId(), estimate: useId(), priority: useId(), assignee: useId(), tags: useId() };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (tagNames.length === 0) {
      setTagsError("Add at least one tag: type its name and press Enter, or pick one.");
      document.getElementById(ids.tags)?.focus();
      return;
    }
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
          tags: tagNames,
        }),
      { success: "Work item created" },
    );
    if (!result.ok) return;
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
        if (!next) {
          clearError();
          setTagsError(null);
        }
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
              onChange={(names) => {
                setTagNames(names);
                setTagsError(null);
              }}
            />
            <FormError error={tagsError} />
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

/**
 * The page's `<h1>`, in the Board's style: the project key in heavy condensed type beside "Work
 * items" (read as "Work items, Website (WEB)").
 */
export function WorkItemsTitle({ project }: { project: { name: string; key: string } }) {
  return (
    <span className="flex items-baseline gap-3">
      <span aria-hidden="true" className="font-condensed text-[2.5rem] leading-[0.9] font-black tracking-[0.01em]">
        {project.key}
      </span>
      <span className="text-xl font-bold tracking-normal [word-spacing:0.06em]">
        Work items
        <span className="sr-only">
          , {project.name} ({project.key})
        </span>
      </span>
    </span>
  );
}

/** "1 of 2 days": days worked against the estimate, the unit agreeing with the estimate (as on Today). */
function DaysWorked({ worked, estimate, over }: { worked: number; estimate: number; over: boolean }) {
  return (
    <span className="text-[0.8125rem] whitespace-nowrap tabular-nums">
      <b className={cn("font-bold", over && "text-destructive")}>{worked}</b> of {estimate} {estimate === 1 ? "day" : "days"}
    </span>
  );
}

// Desktop columns: code · title and tags · type · priority · status · assignee · days worked.
// Below lg a line stacks: code beside the title, then the stamps, then assignee and days.
const ROW =
  "grid grid-cols-[4.5rem_minmax(0,1fr)_2rem] gap-x-4 lg:grid-cols-[4.5rem_minmax(0,1fr)_7rem_5.5rem_7rem_8rem_8.5rem_2rem] lg:items-baseline";

/**
 * The list's tally, printed like the Board's: each count's condensed numeral leads its label. It
 * counts the lines below (so it follows the filters); over estimate turns red once above zero.
 */
export function WorkItemsTally({ items }: { items: WorkItemListRow[] }) {
  const byStatus = (status: WorkItemListRow["status"]) => items.filter((i) => i.status === status).length;
  const counts = [
    { label: items.length === 1 ? "work item" : "work items", value: items.length, alert: false, always: true },
    ...STATUS_OPTIONS.map((status) => ({ label: STATUS_LABELS[status], value: byStatus(status), alert: false, always: false })),
    { label: "Over estimate", value: items.filter((i) => i.overEstimate).length, alert: true, always: true },
  ].filter((c) => c.always || c.value > 0);

  return (
    <dl aria-label="Work items tally" className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t pt-3 pb-3">
      {counts.map(({ label, value, alert }) => {
        const flagged = alert && value > 0;
        return (
          <div key={label} className="flex items-baseline gap-1.5">
            <dt className={cn("order-2 text-[0.8125rem]", flagged ? "font-semibold text-destructive" : "text-muted-foreground")}>{label}</dt>
            <dd
              className={cn(
                "font-condensed order-1 text-[1.5rem] leading-none font-extrabold tabular-nums",
                flagged ? "text-destructive" : value === 0 && "text-muted-foreground",
              )}
            >
              {value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/**
 * The project's register of work: one ruled line per item under a 2px ink rule (screens.md's
 * columns: number, title, tags, type, priority, status, assignee, estimate, days worked, over
 * estimate). The code leads in indigo; stamps are outlined InkTags; days read "1 of 2 days".
 */
export function WorkItemsTable({
  items,
  wsSlug,
  workspaceId,
  projectKey,
  filtered,
}: {
  items: WorkItemListRow[];
  wsSlug: string;
  /** For the tag suggestions in a row's "Edit tags". */
  workspaceId: string;
  projectKey: string;
  /** Whether any filter is set, to word the empty state. */
  filtered: boolean;
}) {
  return (
    <div className="flex flex-col border-t-2 border-rule-strong">
      {items.length === 0 ? (
        <div className="mt-4 flex flex-col items-center gap-3 rounded-[0.3rem] border border-dashed px-6 py-10 text-center">
          <InboxIcon aria-hidden="true" className="size-5 text-muted-foreground" />
          <div className="flex max-w-sm flex-col gap-1">
            <p className="font-semibold">No work items</p>
            <p className="text-sm text-balance text-muted-foreground">
              {filtered
                ? "No work items match these filters."
                : "Nothing is open or in progress. Create one with New work item, or show done and cancelled items with the Status filter."}
            </p>
          </div>
          {filtered && <ClearFiltersLink />}
        </div>
      ) : (
        <>
          <div aria-hidden="true" className={cn(ROW, "hidden border-b py-2 lg:grid")}>
            <span className={HEAD}>Number</span>
            <span className={HEAD}>Title</span>
            <span className={HEAD}>Type</span>
            <span className={HEAD}>Priority</span>
            <span className={HEAD}>Status</span>
            <span className={HEAD}>Assignee</span>
            <span className={cn(HEAD, "text-right")}>Days worked</span>
            <span />
          </div>
          <ul aria-label="Work items" className="flex flex-col">
            {items.map((item) => {
              const href = workItemLink(wsSlug, projectKey, item.number);
              const closed = item.status === "done" || item.status === "cancelled";
              return (
                <li key={item.id} className={cn(ROW, "gap-y-2 border-b py-3 text-sm")}>
                  <Link
                    href={href}
                    className="w-fit pt-px text-[0.8125rem] font-bold whitespace-nowrap text-indigo-ink tabular-nums underline-offset-4 hover:underline"
                  >
                    {projectKey}-{item.number}
                  </Link>
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
                    <Link
                      href={href}
                      className={cn(
                        "mr-1 text-[0.9375rem] font-semibold underline-offset-4 hover:underline",
                        closed && "text-muted-foreground line-through decoration-1",
                      )}
                    >
                      {item.title}
                    </Link>
                    {item.tags.map((t) => (
                      <TagBadge key={t.id} name={t.name} color={t.color} />
                    ))}
                    {item.notSubmitted && <NotSubmittedBadge />}
                  </div>
                  {/* Beside the title below lg; the last column on lg. */}
                  <div className="-my-1 justify-self-end lg:order-last lg:self-center">
                    {(item.canEdit || item.canTag || item.canDelete) && (
                      <WorkItemRowMenu item={item} itemKey={`${projectKey}-${item.number}`} workspaceId={workspaceId} />
                    )}
                  </div>

                  {/* Below lg the stamps share one line under the title; on lg each is its own column. */}
                  <div className="col-start-2 flex flex-wrap items-center gap-1.5 lg:contents">
                    <span className="lg:flex">
                      <TypeBadge type={item.type} />
                    </span>
                    <span className="lg:flex">
                      <PriorityBadge priority={item.priority} />
                    </span>
                    <span className="lg:flex">
                      <StatusBadge status={item.status} />
                    </span>
                  </div>

                  <div className="col-start-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 lg:contents">
                    <span className={cn("truncate", !item.assigneeName && "text-muted-foreground")}>
                      {item.assigneeName ?? "Unassigned"}
                    </span>
                    <span className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-end lg:gap-1">
                      <DaysWorked worked={item.daysWorked} estimate={item.estimateDays} over={item.overEstimate} />
                      {item.overEstimate && <OverEstimateBadge />}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}

/** A row's ⋯ menu, shown only when the actor may delete the item (the reporter, leads, admins). */
/**
 * A row's ⋯ menu: Edit (title, description, type, priority) and Delete for the reporter, the
 * project's leads, WS admins and the Super Admin; Edit tags for any project member. Each item opens
 * its own dialog, kept outside the menu so it stays open after the menu closes.
 */
function WorkItemRowMenu({ item, itemKey, workspaceId }: { item: WorkItemListRow; itemKey: string; workspaceId: string }) {
  const [dialog, setDialog] = useState<"edit" | "tags" | "delete" | null>(null);
  const onOpenChange = (which: "edit" | "tags" | "delete") => (open: boolean) => setDialog(open ? which : null);
  return (
    <>
      <RowMenu label={`Actions for ${itemKey}`}>
        {item.canEdit && (
          <DropdownMenuItem onClick={() => setDialog("edit")}>
            <PencilIcon aria-hidden="true" />
            Edit
          </DropdownMenuItem>
        )}
        {item.canTag && (
          <DropdownMenuItem onClick={() => setDialog("tags")}>
            <TagIcon aria-hidden="true" />
            Edit tags
          </DropdownMenuItem>
        )}
        {item.canDelete && (
          <>
            {(item.canEdit || item.canTag) && <DropdownMenuSeparator />}
            <DropdownMenuItem variant="destructive" onClick={() => setDialog("delete")}>
              <Trash2Icon aria-hidden="true" />
              Delete
            </DropdownMenuItem>
          </>
        )}
      </RowMenu>
      {item.canEdit && <WorkItemEditDialog item={item} workspaceId={workspaceId} open={dialog === "edit"} onOpenChange={onOpenChange("edit")} />}
      {item.canTag && (
        <WorkItemTagsDialog
          item={item}
          itemKey={itemKey}
          workspaceId={workspaceId}
          open={dialog === "tags"}
          onOpenChange={onOpenChange("tags")}
        />
      )}
      {item.canDelete && <DeleteWorkItem id={item.id} itemKey={itemKey} open={dialog === "delete"} onOpenChange={onOpenChange("delete")} />}
    </>
  );
}

/** Back to the unfiltered list, from the filtered-empty state. */
function ClearFiltersLink() {
  const pathname = usePathname();
  return (
    <Link href={pathname} className={buttonVariants({ variant: "outline", size: "sm" })}>
      <FilterXIcon aria-hidden="true" />
      Clear filters
    </Link>
  );
}

/**
 * Previous / Next under the register, 25 items a page (user's call, 2026-12-08). Plain links that keep
 * every filter in the URL and change only `page`; hidden when everything fits on one page.
 */
export function WorkItemsPager({
  page,
  pageCount,
  start,
  end,
  total,
}: {
  page: number;
  pageCount: number;
  start: number;
  end: number;
  total: number;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  if (pageCount <= 1) return null;

  function hrefFor(target: number) {
    const params = new URLSearchParams(searchParams.toString());
    if (target <= 1) params.delete("page");
    else params.set("page", String(target));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }

  const pagerButton = buttonVariants({ variant: "outline", size: "sm" });
  return (
    <nav aria-label="Work item pages" className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <p className="text-muted-foreground tabular-nums">
        Showing {start + 1}–{end} of {total}
      </p>
      <div className="flex items-center gap-2">
        {page > 1 ? (
          <Link href={hrefFor(page - 1)} className={pagerButton}>
            <ChevronLeftIcon aria-hidden="true" />
            Previous
          </Link>
        ) : (
          <span aria-disabled="true" className={cn(pagerButton, "pointer-events-none opacity-50")}>
            <ChevronLeftIcon aria-hidden="true" />
            Previous
          </span>
        )}
        <span className="text-muted-foreground tabular-nums">
          Page {page} of {pageCount}
        </span>
        {page < pageCount ? (
          <Link href={hrefFor(page + 1)} className={pagerButton}>
            Next
            <ChevronRightIcon aria-hidden="true" />
          </Link>
        ) : (
          <span aria-disabled="true" className={cn(pagerButton, "pointer-events-none opacity-50")}>
            Next
            <ChevronRightIcon aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}
