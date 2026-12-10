"use client";

import { ArrowDownIcon, ArrowUpIcon, CircleAlertIcon, SearchIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { RaiseBlockerDialog } from "@/components/blockers/raise-blocker-dialog";
import { ConfirmAction } from "@/components/confirm-action";
import { EodForm } from "@/components/today/eod-form";
import { InkTag } from "@/components/ink-tag";
import { NewItemDialog } from "@/components/today/new-item-dialog";
import { RowMenu } from "@/components/register/row-menu";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { DeleteWorkItem } from "@/components/work-items/delete-work-item";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useAction } from "@/lib/use-action";
import {
  addEntryAction,
  markNoWorkAction,
  removeEntryAction,
  reorderEntriesAction,
  searchPlannableItemsAction,
  setEntryDoneAction,
  setTodayNoteAction,
  submitPlanAction,
  undoNoWorkAction,
} from "@/server/actions/day-plans";
import type { AssignedByMeItem, AssignedToMeItem, MyOpenItems, PlannableItemSummary } from "@/server/queries/plannable";
import type { ActiveProjectMember } from "@/server/queries/work-items";
import { StatusBadge } from "@/components/work-items/work-item-badges";
import { answerAssignmentAction } from "@/server/actions/work-items";
import { workItemLink } from "@/lib/links";
import type { DayPlanSummary, EntryView, WorkItemSummary } from "@/server/queries/today";

function ErrorAlert({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="text-sm text-destructive">
      {error}
    </p>
  );
}

/** A sub-section heading inside a project, printed small and tracked like the leaf's labels. */
function SectionHeading({ title, hint, actions }: { title: string; hint?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <h4 className="text-xs font-bold tracking-[0.08em] text-muted-foreground uppercase [word-spacing:0.2em]">{title}</h4>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      {actions}
    </div>
  );
}

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).replace(/_/g, " ");

/** "2 of 1 day", "0.5 of 4 days": days worked against the estimate, the estimate's unit agreeing with it. */
function daysText(worked: number, estimate: number): string {
  return `${worked} of ${estimate} ${estimate === 1 ? "day" : "days"}`;
}

/** The item's code, `KEY-number`, in the leaf's indigo ink. */
function ItemCode({ projectKey, number }: { projectKey: string; number: number }) {
  return (
    <span className="text-[0.8125rem] font-bold whitespace-nowrap text-indigo-ink tabular-nums">
      {projectKey}-{number}
    </span>
  );
}

/** Type over priority, the second line quiet. */
function TypeCell({ type, priority }: { type: string; priority?: string }) {
  return (
    <span className="flex flex-col text-[0.8125rem] leading-snug">
      {capitalize(type)}
      {priority && <span className="text-xs text-muted-foreground">{capitalize(priority)} priority</span>}
    </span>
  );
}

const ADDED = "Added to today's plan";
/** How long the search box waits after the last keystroke before it searches. */
const SEARCH_DELAY_MS = 250;
/** After the plan is submitted, adding an entry submits it too: it shows on the lead's board at once. */
const ADDED_SUBMITTED = "Added to your plan and submitted";

/**
 * One suggestion row: keep (`addEntryAction`) and drop. Drop is purely a client-side dismissal of
 * this row for the current render — there is no `dropSuggestionAction`. `getSuggestions` recomputes
 * "still in_progress, not already in today's plan" from scratch on every load, so nothing
 * server-side needs to remember a drop: the item simply won't be suggested again once it's no
 * longer eligible, and if it's still eligible it's fine for it to reappear after a refresh (same as
 * leaving a browser tab and coming back the next day).
 *
 * Drop asks first (user's call, 2026-12-08): one click only opens the confirmation.
 */
function SuggestionRow({
  item,
  projectId,
  projectKey,
  planSubmitted,
  onDropped,
}: {
  item: WorkItemSummary;
  projectId: string;
  projectKey: string;
  planSubmitted: boolean;
  onDropped: () => void;
}) {
  const { run, submitting, error } = useAction();
  const [confirmDrop, setConfirmDrop] = useState(false);

  return (
    <li className="flex flex-col gap-1 border-b py-2.5">
      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 sm:grid-cols-[4.5rem_minmax(0,1fr)_8rem_auto]">
        <ItemCode projectKey={projectKey} number={item.number} />
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[0.9375rem] font-semibold">{item.title}</span>
          {item.tags.length > 0 && <ItemTags tags={item.tags} />}
        </span>
        <span className="hidden sm:block">
          <TypeCell type={item.type} />
        </span>
        <div className="flex gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={submitting}
            onClick={() => run(() => addEntryAction({ projectId, workItemId: item.id }), { success: planSubmitted ? ADDED_SUBMITTED : ADDED })}
          >
            {planSubmitted ? "Add & submit" : "Keep"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={submitting}
            aria-label={`Drop ${projectKey}-${item.number}`}
            onClick={() => setConfirmDrop(true)}
          >
            Drop
          </Button>
        </div>
      </div>
      <ErrorAlert error={error} />
      <ConfirmAction
        open={confirmDrop}
        onOpenChange={setConfirmDrop}
        title={`Drop ${projectKey}-${item.number} from today's suggestions?`}
        description="It stays in progress and may be suggested again on a later visit. You can still add it from Pick work item."
        confirmLabel="Drop"
        onConfirm={onDropped}
      />
    </li>
  );
}

/** One search result row: number, title, tags, type, priority, days worked/estimate, the over-estimate badge, and an "Add" action (screens.md "Pick work item"). */
function SearchResultRow({
  item,
  projectId,
  projectKey,
  planSubmitted,
  onAdded,
}: {
  item: PlannableItemSummary;
  projectId: string;
  projectKey: string;
  planSubmitted: boolean;
  onAdded: (id: string) => void;
}) {
  const { run, submitting, error } = useAction();

  return (
    <li className="flex flex-col gap-1 border-b py-2.5">
      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1">
        <span className="pt-0.5">
          <ItemCode projectKey={projectKey} number={item.number} />
        </span>
        <div className="flex min-w-0 flex-col gap-1.5">
          <span className="text-[0.9375rem] font-semibold">{item.title}</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
            <span>
              {capitalize(item.type)} · {capitalize(item.priority)} priority
            </span>
            <span className="tabular-nums">{daysText(item.daysWorked, item.estimateDays)}</span>
            {item.tags.map((t) => (
              <TagChip key={t.id} tag={t} />
            ))}
            {item.overEstimate && <InkTag tone="red">Over estimate</InkTag>}
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          loading={submitting}
          onClick={async () => {
            const result = await run(() => addEntryAction({ projectId, workItemId: item.id }), {
              success: planSubmitted ? ADDED_SUBMITTED : ADDED,
            });
            if (result.ok) onAdded(item.id);
          }}
        >
          {planSubmitted ? "Add & submit" : "Add"}
        </Button>
      </div>
      <ErrorAlert error={error} />
    </li>
  );
}

/**
 * Search box over `searchPlannableItems`, called through `searchPlannableItemsAction` rather than
 * directly: no existing client component calls a read query function straight from the client (only
 * `defineAction`-wrapped mutations), so this keeps that one calling convention instead of adding a
 * second one just for this read. `refresh: false`: a search must not re-fetch and re-render the
 * whole page on every query, and it needs no success toast either.
 */
function SearchBox({
  projectId,
  projectKey,
  date,
  planSubmitted,
  trailing,
}: {
  projectId: string;
  projectKey: string;
  date: string;
  planSubmitted: boolean;
  /** Shown at the end of the search row, for "+ New work item". */
  trailing?: React.ReactNode;
}) {
  const { run, submitting, error } = useAction();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlannableItemSummary[]>([]);
  const [searchedFor, setSearchedFor] = useState<string | null>(null);
  // Searches run as you type, after a short pause. Each one takes a ticket; a response whose ticket
  // is no longer the latest is dropped, so a slow early search never overwrites a newer one.
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function search(value: string, ticket: number) {
    const result = await run(() => searchPlannableItemsAction({ projectId, q: value, date }), { refresh: false, read: true });
    if (ticket !== latest.current || !result.ok) return;
    setResults(result.data);
    setSearchedFor(value.trim());
  }

  /** Schedules a search for `value` after `delay` ms, cancelling any pending one; an empty box clears the results. */
  function schedule(value: string, delay: number) {
    clearTimeout(timer.current);
    const ticket = ++latest.current;
    if (value.trim().length === 0) {
      setResults([]);
      setSearchedFor(null);
      return;
    }
    timer.current = setTimeout(() => void search(value, ticket), delay);
  }

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        // Enter searches at once instead of waiting for the pause.
        e.preventDefault();
        schedule(query, 0);
      }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1 sm:max-w-md">
          <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search work items"
            className="pr-8 pl-8"
            placeholder="Search by number, title or tag"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              schedule(e.target.value, SEARCH_DELAY_MS);
            }}
          />
          {submitting && (
            <Spinner aria-label="Searching" className="absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          )}
        </div>
        {trailing}
      </div>
      <ErrorAlert error={error} />
      {results.length > 0 ? (
        <ul className="flex flex-col border-t">
          {results.map((item) => (
            <SearchResultRow
              key={item.id}
              item={item}
              projectId={projectId}
              projectKey={projectKey}
              planSubmitted={planSubmitted}
              onAdded={(id) => setResults((prev) => prev.filter((r) => r.id !== id))}
            />
          ))}
        </ul>
      ) : (
        searchedFor !== null && (
          <p aria-live="polite" className="text-sm text-muted-foreground">
            No work items you can plan match &ldquo;{searchedFor}&rdquo;.
          </p>
        )
      )}
    </form>
  );
}

/**
 * "Your open items" under the search (user's call, 2026-12-08): the member's own open and in-progress
 * items not in today's plan, newest first, each with the search's Add. This is where an item made
 * with **Create only** waits until it is planned. Capped by the query; past that, the search finds the rest.
 */
function MyOpenItemsList({
  openItems,
  projectId,
  projectKey,
  planSubmitted,
  workItemsHref,
}: {
  openItems: MyOpenItems;
  projectId: string;
  projectKey: string;
  planSubmitted: boolean;
  workItemsHref: string;
}) {
  // Hidden at once on Add; the page refresh then drops it from the list for good.
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const items = openItems.items.filter((item) => !addedIds.has(item.id));
  if (items.length === 0) return null;
  const headingId = `open-items-${projectId}`;
  return (
    <div className="flex flex-col gap-1.5 pt-2">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <h5 id={headingId} className="text-sm font-semibold">
          Your open items
        </h5>
        <p className="text-xs text-muted-foreground">Assigned to you and not in today&apos;s plan.</p>
      </div>
      <ul aria-labelledby={headingId} className="flex flex-col border-t">
        {items.map((item) => (
          <SearchResultRow
            key={item.id}
            item={item}
            projectId={projectId}
            projectKey={projectKey}
            planSubmitted={planSubmitted}
            onAdded={(id) => setAddedIds((prev) => new Set(prev).add(id))}
          />
        ))}
      </ul>
      {openItems.total > openItems.items.length && (
        <p className="text-xs text-muted-foreground tabular-nums">
          Showing {openItems.items.length} of {openItems.total}. Search to find the rest, or{" "}
          <Link href={workItemsHref} className="font-medium text-foreground underline underline-offset-4">
            see all work items
          </Link>
          .
        </p>
      )}
    </div>
  );
}

/**
 * One "Assigned to you" row (F1, user's call 2026-12-10): an item someone else gave the member, with
 * who gave it, **Add to plan** (or **Add to plan & submit** once the plan is submitted, as the search's
 * Add) and **Not now**, which hides it from this section for good; it stays in "Your open items".
 */
function OfferRow({
  item,
  projectId,
  projectKey,
  planSubmitted,
  onAnswered,
}: {
  item: AssignedToMeItem;
  projectId: string;
  projectKey: string;
  planSubmitted: boolean;
  onAnswered: (id: string) => void;
}) {
  const add = useAction();
  const notNow = useAction();
  const busy = add.submitting || notNow.submitting;
  const key = `${projectKey}-${item.number}`;

  return (
    <li className="flex flex-col gap-1 border-b py-2.5">
      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-2 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto]">
        <span className="pt-0.5">
          <ItemCode projectKey={projectKey} number={item.number} />
        </span>
        <div className="flex min-w-0 flex-col gap-1.5">
          <span className="text-[0.9375rem] font-semibold">{item.title}</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
            <span>From {item.assignedByName}</span>
            <span>
              {capitalize(item.type)} · {capitalize(item.priority)} priority
            </span>
            <span className="tabular-nums">{daysText(item.daysWorked, item.estimateDays)}</span>
            {item.tags.map((t) => (
              <TagChip key={t.id} tag={t} />
            ))}
            {item.overEstimate && <InkTag tone="red">Over estimate</InkTag>}
          </div>
        </div>
        <div className="col-start-2 flex gap-1.5 sm:col-start-auto">
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={add.submitting}
            disabled={busy}
            onClick={async () => {
              const result = await add.run(() => addEntryAction({ projectId, workItemId: item.id }), {
                success: planSubmitted ? ADDED_SUBMITTED : ADDED,
              });
              if (result.ok) onAnswered(item.id);
            }}
          >
            {planSubmitted ? "Add to plan & submit" : "Add to plan"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            loading={notNow.submitting}
            disabled={busy}
            aria-label={`Not now: ${key}`}
            onClick={async () => {
              const result = await notNow.run(() => answerAssignmentAction({ workItemId: item.id }), {
                success: `${key} moved to Your open items`,
              });
              if (result.ok) onAnswered(item.id);
            }}
          >
            Not now
          </Button>
        </div>
      </div>
      <ErrorAlert error={add.error ?? notNow.error} />
    </li>
  );
}

/** "Assigned to you" (F1): the offers waiting for the member's answer, above Pick work item. */
function AssignedToMeSection({
  items: offered,
  projectId,
  projectKey,
  planSubmitted,
}: {
  items: AssignedToMeItem[];
  projectId: string;
  projectKey: string;
  planSubmitted: boolean;
}) {
  // Hidden at once on an answer; the page refresh then drops it for good.
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
  const items = offered.filter((item) => !answeredIds.has(item.id));
  if (items.length === 0) return null;
  return (
    <section className="flex flex-col gap-2">
      <SectionHeading title="Assigned to you" hint="Someone gave you these. Add one to today's plan, or leave it for later." />
      <ul className="flex flex-col border-t">
        {items.map((item) => (
          <OfferRow
            key={item.id}
            item={item}
            projectId={projectId}
            projectKey={projectKey}
            planSubmitted={planSubmitted}
            onAnswered={(id) => setAnsweredIds((prev) => new Set(prev).add(id))}
          />
        ))}
      </ul>
    </section>
  );
}

/**
 * "Assigned by you" under "Your open items" (F1, user's call 2026-12-10): open items the member
 * reported and gave to someone else, with the assignee and status, each linking to the item.
 * Read-only: the item belongs in its assignee's plan.
 */
function AssignedByMeList({ items, projectId, projectKey, wsSlug }: { items: AssignedByMeItem[]; projectId: string; projectKey: string; wsSlug: string }) {
  if (items.length === 0) return null;
  const headingId = `assigned-by-me-${projectId}`;
  return (
    <div className="flex flex-col gap-1.5 pt-2">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <h5 id={headingId} className="text-sm font-semibold">
          Assigned by you
        </h5>
        <p className="text-xs text-muted-foreground">Open items you gave to someone else.</p>
      </div>
      <ul aria-labelledby={headingId} className="flex flex-col border-t">
        {items.map((item) => (
          <li key={item.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-x-4 border-b py-2 text-sm">
            <ItemCode projectKey={projectKey} number={item.number} />
            <Link href={workItemLink(wsSlug, projectKey, item.number)} className="min-w-0 truncate font-medium hover:underline">
              {item.title}
            </Link>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="truncate">{item.assigneeName}</span>
              <StatusBadge status={item.status} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One today's-entries row: a done toggle, title, today-note (saved when it loses focus), remove, up/down reordering and "Raise blocker". */
/** One tag as a small outlined chip with its colour dot: the same look in search results and in today's entries. */
function TagChip({ tag }: { tag: { name: string; color: string } }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[0.25rem] border px-1.5 py-px text-foreground">
      <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: tag.color }} />
      {tag.name}
    </span>
  );
}

function ItemTags({ tags }: { tags: Array<{ id: string; name: string; color: string }> }) {
  return (
    <span className="mt-0.5 flex flex-wrap gap-1.5 text-xs" aria-label="Tags">
      {tags.map((t) => (
        <TagChip key={t.id} tag={t} />
      ))}
    </span>
  );
}

function EntryRow({
  entry,
  projectKey,
  reorderBusy,
  onMoveUp,
  onMoveDown,
}: {
  entry: EntryView;
  projectKey: string;
  reorderBusy: boolean;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}) {
  const id = useId();
  // Separate runners, so saving a note doesn't spin the Remove button (and vice versa).
  const edit = useAction();
  const remove = useAction();
  const toggle = useAction();
  const [note, setNote] = useState(entry.todayNote ?? "");
  const [confirmDelete, setConfirmDelete] = useState(false);
  // The tick shows the moment it is clicked: `doneWanted` stands in for the saved value while
  // `toggle` runs (which lasts until the refreshed entry arrives), and falls away on failure.
  const [doneWanted, setDoneWanted] = useState<boolean | null>(null);
  const done = toggle.submitting && doneWanted !== null ? doneWanted : entry.status === "done";

  function saveNote() {
    const next = note.trim().length > 0 ? note : null;
    if (next !== entry.todayNote) edit.run(() => setTodayNoteAction({ entryId: entry.id, todayNote: next }), { success: "Note saved" });
  }

  return (
    <li className="flex flex-col gap-1 border-b py-3">
      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-2.5 lg:grid-cols-[4.5rem_minmax(0,1fr)_7.5rem_8rem_7rem_18.75rem]">
        <span className="pt-0.5">
          <ItemCode projectKey={projectKey} number={entry.number} />
        </span>

        <div className="flex min-w-0 flex-col gap-0.5">
          <span className={cn("text-[0.9375rem] font-semibold", done && "text-muted-foreground line-through decoration-1")}>{entry.title}</span>
          {entry.tags.length > 0 && <ItemTags tags={entry.tags} />}
          <label htmlFor={`${id}-note`} className="mt-1 text-[0.6875rem] font-semibold text-muted-foreground">
            Today&apos;s note
          </label>
          {/* Grows with its text; a dashed edge at rest says it can be edited, solid on hover and focus. */}
          <Textarea
            id={`${id}-note`}
            rows={1}
            className="min-h-8 resize-none rounded-md border-dashed px-2 py-1 text-[0.8125rem] leading-snug shadow-none hover:border-solid focus-visible:border-solid disabled:cursor-default disabled:border-transparent disabled:bg-transparent disabled:px-0 disabled:opacity-100 md:text-[0.8125rem] dark:bg-transparent"
            placeholder="What you plan to get done (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={(e) => {
              // One line of intent: Enter saves rather than starting a new line.
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.blur();
              }
            }}
            onBlur={saveNote}
          />
        </div>

        {/* Below desktop width, type and days sit side by side; on desktop each is its own column. */}
        <div className="col-start-2 flex gap-8 lg:contents">
          <span className="lg:pt-0.5">
            <TypeCell type={entry.type} priority={entry.priority} />
          </span>

          <span className="flex flex-col text-[0.8125rem] leading-snug lg:pt-0.5">
            <span className="tabular-nums">
              <b className="font-bold">{entry.daysWorked}</b> of {entry.estimateDays} {entry.estimateDays === 1 ? "day" : "days"}
            </span>
            {entry.overEstimate ? (
              <span className="text-xs font-bold text-destructive">Over estimate</span>
            ) : (
              <span className="text-xs text-muted-foreground tabular-nums">
                {Math.max(entry.estimateDays - entry.daysWorked, 0)} {entry.estimateDays - entry.daysWorked === 1 ? "day" : "days"} left
              </span>
            )}
          </span>
        </div>

        <label className="col-start-2 flex w-fit items-center gap-2 text-[0.8125rem] lg:col-start-auto lg:pt-1">
          <input
            type="checkbox"
            className="size-4 shrink-0"
            aria-label={`Done: ${entry.title}`}
            checked={done}
            aria-busy={toggle.submitting}
            onChange={(e) => {
              if (toggle.submitting) return;
              const next = e.target.checked;
              setDoneWanted(next);
              toggle.run(() => setEntryDoneAction({ entryId: entry.id, done: next }), {
                success: next ? "Marked done" : "No longer marked done",
              });
            }}
          />
          Goal done
        </label>

        <div className="col-start-2 flex flex-wrap items-center gap-1 lg:col-start-auto lg:justify-end">
          {entry.blocked && (
            <span className="mr-1 flex items-center gap-1 text-[0.8125rem] font-bold text-destructive">
              <CircleAlertIcon aria-hidden="true" className="size-4" />
              Blocked
            </span>
          )}
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Move up" disabled={reorderBusy || !onMoveUp} onClick={onMoveUp}>
            <ArrowUpIcon />
          </Button>
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Move down" disabled={reorderBusy || !onMoveDown} onClick={onMoveDown}>
            <ArrowDownIcon />
          </Button>
          <RaiseBlockerDialog workItemId={entry.workItemId} itemTitle={entry.title} triggerVariant="outline" />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            loading={remove.submitting}
            onClick={() => remove.run(() => removeEntryAction({ entryId: entry.id }), { success: "Removed from today's plan" })}
          >
            Remove
          </Button>
          {entry.canDeleteItem && (
            <>
              {/* Remove only takes it off today's plan; this deletes the work item itself, so it sits behind a menu and a confirmation. */}
              <RowMenu label={`More actions for ${projectKey}-${entry.number}`}>
                <DropdownMenuItem variant="destructive" onClick={() => setConfirmDelete(true)}>
                  <Trash2Icon aria-hidden="true" />
                  Delete work item
                </DropdownMenuItem>
              </RowMenu>
              <DeleteWorkItem id={entry.workItemId} itemKey={`${projectKey}-${entry.number}`} open={confirmDelete} onOpenChange={setConfirmDelete} />
            </>
          )}
        </div>
      </div>
      <ErrorAlert error={edit.error ?? remove.error} />
    </li>
  );
}

/**
 * Today's entries, in `position` order. Reordering (screens.md says "drag to reorder") is done with
 * up/down buttons instead: this project has no drag-and-drop library, so plain buttons calling the
 * same `reorderEntriesAction` are the simplest substitute.
 */
function EntriesList({
  entries,
  projectKey,
  dayPlanId,
}: {
  entries: EntryView[];
  projectKey: string;
  dayPlanId: string | null;
}) {
  const { run, submitting, error } = useAction();

  function move(index: number, direction: -1 | 1) {
    if (!dayPlanId) return;
    const target = index + direction;
    if (target < 0 || target >= entries.length) return;
    const entryIds = entries.map((e) => e.id);
    [entryIds[index], entryIds[target]] = [entryIds[target], entryIds[index]];
    run(() => reorderEntriesAction({ dayPlanId, entryIds }), { success: "Order saved" });
  }

  if (entries.length === 0) {
    return (
      <p className="border-y border-dashed px-3 py-5 text-center text-sm text-muted-foreground">
        No entries yet. Keep a suggestion, search for a work item, or create a new one.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Column heads for wide screens; each row's cells carry their own meaning for screen readers. */}
      <div
        aria-hidden="true"
        className="hidden h-8 grid-cols-[4.5rem_minmax(0,1fr)_7.5rem_8rem_7rem_18.75rem] items-center gap-x-4 border-b text-[0.6875rem] font-bold tracking-[0.08em] text-muted-foreground uppercase [word-spacing:0.2em] lg:grid"
      >
        <span>Item</span>
        <span>Work and today&apos;s note</span>
        <span>Type</span>
        <span>Days worked</span>
        <span>Goal</span>
        <span />
      </div>
      <ul className="-mt-2 flex flex-col">
        {entries.map((entry, i) => (
          <EntryRow
            key={entry.id}
            entry={entry}
            projectKey={projectKey}
            reorderBusy={submitting}
            onMoveUp={i > 0 ? () => move(i, -1) : undefined}
            onMoveDown={i < entries.length - 1 ? () => move(i, 1) : undefined}
          />
        ))}
      </ul>
      <ErrorAlert error={error} />
    </div>
  );
}

/**
 * The interactive "Morning plan (per project)" panel (screens.md): suggestions (keep/drop), the
 * "Pick work item" search with "+ New work item", today's entries (note/done/remove/reorder, plus a
 * "blocked" badge and "Raise blocker" per entry), the EOD form once the plan is submitted, "No work
 * on this project today", and "Submit plan".
 *
 * Each sub-section is its own sibling `<section>` with its own heading (never nested), so the E2E
 * specs can scope to "the section whose heading is Today's entries" without catching the others.
 */
export function ItemPicker({
  projectId,
  workspaceId,
  projectKey,
  date,
  dayPlan,
  entries,
  suggestions,
  myOpenItems,
  assignedToMe,
  assignedByMe,
  members,
  actorId,
  wsSlug,
  workItemsHref,
}: {
  projectId: string;
  workspaceId: string;
  projectKey: string;
  date: string;
  dayPlan: DayPlanSummary | null;
  entries: EntryView[];
  suggestions: WorkItemSummary[];
  myOpenItems: MyOpenItems;
  assignedToMe: AssignedToMeItem[];
  assignedByMe: AssignedByMeItem[];
  /** The project's active members, for the "+ New work item" Assignee select. */
  members: ActiveProjectMember[];
  actorId: string;
  wsSlug: string;
  /** The project's Work items list, filtered to the member's own and unassigned items. */
  workItemsHref: string;
}) {
  const noWorkAction = useAction();
  const submitAction = useAction();
  const [droppedIds, setDroppedIds] = useState<Set<string>>(new Set());

  // The checkbox and the sections it hides switch the moment it is clicked: `noWorkWanted` stands in
  // for the saved value while the save runs (until the refreshed plan arrives), and falls away if it fails.
  const [noWorkWanted, setNoWorkWanted] = useState<boolean | null>(null);
  const noWork = noWorkAction.submitting && noWorkWanted !== null ? noWorkWanted : (dayPlan?.noWork ?? false);
  const planSubmitted = !!dayPlan?.planSubmittedAt;
  // A day whose EOD is in is not rendered here at all: `TodaySections` shows `DayClosed` instead.
  const visibleSuggestions = suggestions.filter((s) => !droppedIds.has(s.id));
  // `markNoWork` refuses a plan that already has entries, so say so up front instead of failing.
  const noWorkBlocked = !noWork && entries.length > 0;

  const showEod = !!dayPlan && planSubmitted && !noWork;
  const planFooter = (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <label className={cn("flex w-fit items-center gap-2 text-sm", noWorkBlocked && "text-muted-foreground")}>
            <input
              type="checkbox"
              className="size-4"
              checked={noWork}
              disabled={noWorkBlocked}
              aria-busy={noWorkAction.submitting}
              onChange={(e) => {
                if (noWorkAction.submitting) return;
                const checked = e.target.checked;
                setNoWorkWanted(checked);
                noWorkAction.run(
                  () => (checked ? markNoWorkAction({ projectId }) : undoNoWorkAction({ projectId })),
                  { success: checked ? "Marked as no work today" : "No work today undone" },
                );
              }}
            />
            No work on this project today
          </label>
          {noWorkBlocked && (
            <p className="text-xs text-muted-foreground">Remove today&apos;s entries first to mark no work.</p>
          )}
        </div>

        {/* Hidden once submitted: entry changes save as they are made, and submitting again after
            plan-due would mark an on-time plan late. */}
        {!noWork && !planSubmitted && (
          <Button
            type="button"
            size="lg"
            className="px-4 font-semibold"
            loading={submitAction.submitting}
            onClick={() => submitAction.run(() => submitPlanAction({ projectId }), { success: "Plan submitted" })}
          >
            Submit plan
          </Button>
        )}
        {!noWork && planSubmitted && (
          <p className="text-xs text-muted-foreground">
            Your plan is submitted. Changes save as you make them, and an item you add now is submitted with it.
          </p>
        )}
      </div>
      <ErrorAlert error={noWorkAction.error} />
      <ErrorAlert error={submitAction.error} />
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      {!noWork && visibleSuggestions.length > 0 && (
        <section className="flex flex-col gap-2">
          <SectionHeading title="Suggestions" hint="Still in progress from your earlier days." />
          <ul className="flex flex-col border-t">
            {visibleSuggestions.map((item) => (
              <SuggestionRow
                key={item.id}
                item={item}
                projectId={projectId}
                projectKey={projectKey}
                planSubmitted={planSubmitted}
                onDropped={() => setDroppedIds((prev) => new Set(prev).add(item.id))}
              />
            ))}
          </ul>
        </section>
      )}

      {!noWork && (
        <AssignedToMeSection items={assignedToMe} projectId={projectId} projectKey={projectKey} planSubmitted={planSubmitted} />
      )}

      {!noWork && (
        <section className="flex flex-col gap-2">
          <SectionHeading title="Pick work item" />
          <SearchBox
            projectId={projectId}
            projectKey={projectKey}
            date={date}
            planSubmitted={planSubmitted}
            trailing={
              <NewItemDialog
                projectId={projectId}
                workspaceId={workspaceId}
                projectKey={projectKey}
                planSubmitted={planSubmitted}
                members={members}
                currentUserId={actorId}
              />
            }
          />
          <MyOpenItemsList
            openItems={myOpenItems}
            projectId={projectId}
            projectKey={projectKey}
            planSubmitted={planSubmitted}
            workItemsHref={workItemsHref}
          />
          <AssignedByMeList items={assignedByMe} projectId={projectId} projectKey={projectKey} wsSlug={wsSlug} />
        </section>
      )}

      <section className="flex flex-col gap-2">
        <SectionHeading
          title="Today's entries"
          actions={
            !noWork && entries.length > 0 ? (
              <span className="text-xs text-muted-foreground tabular-nums">
                {entries.filter((e) => e.status === "done").length}/{entries.length} done
              </span>
            ) : undefined
          }
        />
        {noWork ? (
          <p className="border-y border-dashed px-3 py-5 text-center text-sm text-muted-foreground">
            No work on this project today.
          </p>
        ) : (
          <EntriesList entries={entries} projectKey={projectKey} dayPlanId={dayPlan?.id ?? null} />
        )}
      </section>

      {/* Once the plan is in, the EOD form follows and its Submit EOD closes the project for the day, so this row moves up. */}
      {showEod && planFooter}

      {dayPlan && showEod && (
        <section className="flex flex-col gap-2 pt-2">
          <SectionHeading title="End of day" hint="How did each entry go? A note is required for Partial and Not done." />
          <EodForm dayPlanId={dayPlan.id} entries={entries} projectKey={projectKey} />
        </section>
      )}

      {!showEod && planFooter}

    </div>
  );
}
