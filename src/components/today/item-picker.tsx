"use client";

import { ArrowDownIcon, ArrowUpIcon, SearchIcon } from "lucide-react";
import { useId, useState } from "react";
import { RaiseBlockerDialog } from "@/components/blockers/raise-blocker-dialog";
import { EodForm } from "@/components/today/eod-form";
import { NewItemDialog } from "@/components/today/new-item-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import type { PlannableItemSummary } from "@/server/queries/plannable";
import type { DayPlanSummary, EntryView, WorkItemSummary } from "@/server/queries/today";

function ErrorAlert({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="text-sm text-destructive">
      {error}
    </p>
  );
}

/** A sub-section heading inside a project card, with optional actions on the right. */
function SectionHeading({ title, hint, actions }: { title: string; hint?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div className="flex flex-col gap-0.5">
        <h4 className="text-sm font-semibold">{title}</h4>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      {actions}
    </div>
  );
}

const ADDED = "Added to today's plan";

/**
 * One suggestion row: keep (`addEntryAction`) and drop. Drop is purely a client-side dismissal of
 * this row for the current render — there is no `dropSuggestionAction`. `getSuggestions` recomputes
 * "still in_progress, not already in today's plan" from scratch on every load, so nothing
 * server-side needs to remember a drop: the item simply won't be suggested again once it's no
 * longer eligible, and if it's still eligible it's fine for it to reappear after a refresh (same as
 * leaving a browser tab and coming back the next day).
 */
function SuggestionRow({ item, projectId, onDropped }: { item: WorkItemSummary; projectId: string; onDropped: () => void }) {
  const { run, submitting, error } = useAction();

  return (
    <li className="flex flex-col gap-1 rounded-lg border bg-card px-3 py-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2 text-sm">
          <span className="font-mono text-xs text-muted-foreground">#{item.number}</span>
          <span className="min-w-0">{item.title}</span>
          <Badge variant="outline" className="capitalize">
            {item.type}
          </Badge>
        </span>
        <div className="flex gap-1.5">
          <Button
            type="button"
            size="sm"
            loading={submitting}
            onClick={() => run(() => addEntryAction({ projectId, workItemId: item.id }), { success: ADDED })}
          >
            Keep
          </Button>
          <Button type="button" variant="ghost" size="sm" disabled={submitting} onClick={onDropped}>
            Drop
          </Button>
        </div>
      </div>
      <ErrorAlert error={error} />
    </li>
  );
}

/** One search result row: number, title, tags, type, priority, days worked/estimate, the over-estimate badge, and an "Add" action (screens.md "Pick work item"). */
function SearchResultRow({
  item,
  projectId,
  onAdded,
}: {
  item: PlannableItemSummary;
  projectId: string;
  onAdded: (id: string) => void;
}) {
  const { run, submitting, error } = useAction();

  return (
    <li className="flex flex-col gap-1 rounded-lg border bg-card px-3 py-2">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <span className="text-sm">
            <span className="font-mono text-xs text-muted-foreground">#{item.number}</span> {item.title}
          </span>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <Badge variant="outline" className="capitalize">
              {item.type}
            </Badge>
            <Badge variant="outline" className="capitalize">
              {item.priority}
            </Badge>
            <span className="tabular-nums">
              {item.daysWorked}/{item.estimateDays} days
            </span>
            {item.tags.map((t) => (
              <span key={t.id} style={{ backgroundColor: t.color }} className="rounded-full px-2 py-0.5 text-white">
                {t.name}
              </span>
            ))}
            {item.overEstimate && <Badge variant="destructive">Over estimate</Badge>}
          </div>
        </div>
        <Button
          type="button"
          size="sm"
          loading={submitting}
          onClick={async () => {
            const result = await run(() => addEntryAction({ projectId, workItemId: item.id }), { success: ADDED });
            if (result.ok) onAdded(item.id);
          }}
        >
          Add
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
function SearchBox({ projectId, date }: { projectId: string; date: string }) {
  const { run, submitting, error } = useAction();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlannableItemSummary[]>([]);
  const [searchedFor, setSearchedFor] = useState<string | null>(null);

  async function search() {
    const q = query.trim();
    const result = await run(() => searchPlannableItemsAction({ projectId, q: query, date }), { refresh: false });
    if (result.ok) {
      setResults(result.data);
      setSearchedFor(q);
    }
  }

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        void search();
      }}
    >
      <div className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search work items"
            className="pl-8"
            placeholder="Search by number, title or tag"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button type="submit" variant="secondary" loading={submitting} disabled={query.trim().length === 0}>
          Search
        </Button>
      </div>
      <ErrorAlert error={error} />
      {results.length > 0 ? (
        <ul className="flex flex-col gap-1.5">
          {results.map((item) => (
            <SearchResultRow
              key={item.id}
              item={item}
              projectId={projectId}
              onAdded={(id) => setResults((prev) => prev.filter((r) => r.id !== id))}
            />
          ))}
        </ul>
      ) : (
        searchedFor !== null && (
          <p className="text-sm text-muted-foreground">
            No work items you can plan match &ldquo;{searchedFor}&rdquo;.
          </p>
        )
      )}
    </form>
  );
}

/** One today's-entries row: a done toggle, title, today-note (saved when it loses focus), remove, up/down reordering and "Raise blocker". */
function EntryRow({
  entry,
  closed,
  reorderBusy,
  onMoveUp,
  onMoveDown,
}: {
  entry: EntryView;
  closed: boolean;
  reorderBusy: boolean;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}) {
  const id = useId();
  // Separate runners, so saving a note doesn't spin the Remove button (and vice versa).
  const edit = useAction();
  const remove = useAction();
  const [note, setNote] = useState(entry.todayNote ?? "");
  const done = entry.status === "done";

  function saveNote() {
    const next = note.trim().length > 0 ? note : null;
    if (next !== entry.todayNote) edit.run(() => setTodayNoteAction({ entryId: entry.id, todayNote: next }), { success: "Note saved" });
  }

  return (
    <li className="flex flex-col gap-2.5 rounded-lg border bg-card p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5 pt-1">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            aria-label={`Done: ${entry.title}`}
            checked={done}
            disabled={closed || edit.submitting}
            onChange={(e) =>
              edit.run(() => setEntryDoneAction({ entryId: entry.id, done: e.target.checked }), {
                success: e.target.checked ? "Marked done" : "No longer marked done",
              })
            }
          />
          <span className={cn("min-w-0 text-sm font-medium", done && "text-muted-foreground line-through")}>{entry.title}</span>
          {entry.blocked && <Badge variant="destructive">Blocked</Badge>}
        </div>
        <div className="flex items-center gap-1">
          {!closed && (
            <>
              <Button type="button" variant="ghost" size="icon-sm" aria-label="Move up" disabled={reorderBusy || !onMoveUp} onClick={onMoveUp}>
                <ArrowUpIcon />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Move down"
                disabled={reorderBusy || !onMoveDown}
                onClick={onMoveDown}
              >
                <ArrowDownIcon />
              </Button>
            </>
          )}
          <RaiseBlockerDialog workItemId={entry.workItemId} itemTitle={entry.title} triggerVariant="ghost" />
          {!closed && (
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
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
        <label htmlFor={`${id}-note`} className="shrink-0 text-xs text-muted-foreground">
          Today&apos;s note
        </label>
        <Input
          id={`${id}-note`}
          className="h-7"
          placeholder={closed ? undefined : "What you plan to get done (optional)"}
          value={note}
          disabled={closed}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
          onBlur={saveNote}
        />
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
  dayPlanId,
  closed,
}: {
  entries: EntryView[];
  dayPlanId: string | null;
  closed: boolean;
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
      <p className="rounded-lg border border-dashed px-3 py-4 text-center text-sm text-muted-foreground">
        No entries yet. Keep a suggestion, search for a work item, or create a new one.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2">
        {entries.map((entry, i) => (
          <EntryRow
            key={entry.id}
            entry={entry}
            closed={closed}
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
  date,
  dayPlan,
  entries,
  suggestions,
}: {
  projectId: string;
  date: string;
  dayPlan: DayPlanSummary | null;
  entries: EntryView[];
  suggestions: WorkItemSummary[];
}) {
  const noWorkAction = useAction();
  const submitAction = useAction();
  const [droppedIds, setDroppedIds] = useState<Set<string>>(new Set());

  const noWork = dayPlan?.noWork ?? false;
  const planSubmitted = !!dayPlan?.planSubmittedAt;
  // A day closed by a real EOD submission blocks further plan edits (functionality.md "Edit
  // windows"). "No work" also sets `eod_submitted_at`, but that's not this kind of close — the
  // member must still be able to reach the checkbox below to undo it, so `noWork` days aren't
  // treated as closed here.
  const closed = !!dayPlan?.eodSubmittedAt && !noWork;
  const visibleSuggestions = suggestions.filter((s) => !droppedIds.has(s.id));
  // `markNoWork` refuses a plan that already has entries, so say so up front instead of failing.
  const noWorkBlocked = !noWork && (entries.length > 0 || closed);

  return (
    <div className="flex flex-col gap-6">
      {!noWork && !closed && visibleSuggestions.length > 0 && (
        <section className="flex flex-col gap-2">
          <SectionHeading title="Suggestions" hint="Still in progress from your earlier days." />
          <ul className="flex flex-col gap-1.5">
            {visibleSuggestions.map((item) => (
              <SuggestionRow
                key={item.id}
                item={item}
                projectId={projectId}
                onDropped={() => setDroppedIds((prev) => new Set(prev).add(item.id))}
              />
            ))}
          </ul>
        </section>
      )}

      {!noWork && !closed && (
        <section className="flex flex-col gap-2">
          <SectionHeading title="Pick work item" actions={<NewItemDialog projectId={projectId} />} />
          <SearchBox projectId={projectId} date={date} />
        </section>
      )}

      <section className="flex flex-col gap-2">
        <SectionHeading
          title="Today's entries"
          hint={closed ? "Closed: your EOD is in, so the plan can no longer change." : undefined}
          actions={
            !noWork && entries.length > 0 ? (
              <span className="text-xs text-muted-foreground tabular-nums">
                {entries.filter((e) => e.status === "done").length}/{entries.length} done
              </span>
            ) : undefined
          }
        />
        {noWork ? (
          <p className="rounded-lg border border-dashed px-3 py-4 text-center text-sm text-muted-foreground">
            No work on this project today.
          </p>
        ) : (
          <EntriesList entries={entries} dayPlanId={dayPlan?.id ?? null} closed={closed} />
        )}
      </section>

      {dayPlan && planSubmitted && !noWork && (
        <section className="flex flex-col gap-2 border-t pt-5">
          <SectionHeading title="End of day" hint="How did each entry go? A note is required for Partial and Not done." />
          <EodForm dayPlanId={dayPlan.id} eodSubmittedAt={dayPlan.eodSubmittedAt} entries={entries} />
        </section>
      )}

      <div className="flex flex-col gap-2 border-t pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <label className={cn("flex w-fit items-center gap-2 text-sm", noWorkBlocked && "text-muted-foreground")}>
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={noWork}
                disabled={noWorkAction.submitting || noWorkBlocked}
                onChange={(e) => {
                  const checked = e.target.checked;
                  noWorkAction.run(
                    () => (checked ? markNoWorkAction({ projectId }) : undoNoWorkAction({ projectId })),
                    { success: checked ? "Marked as no work today" : "No work today undone" },
                  );
                }}
              />
              No work on this project today
            </label>
            {noWorkBlocked && !closed && (
              <p className="text-xs text-muted-foreground">Remove today&apos;s entries first to mark no work.</p>
            )}
          </div>

          {/* Hidden once submitted: entry changes save as they are made, and submitting again after
              plan-due would mark an on-time plan late. */}
          {!noWork && !planSubmitted && (
            <Button type="button" loading={submitAction.submitting} onClick={() => submitAction.run(() => submitPlanAction({ projectId }), { success: "Plan submitted" })}>
              Submit plan
            </Button>
          )}
          {!noWork && planSubmitted && !closed && (
            <p className="text-xs text-muted-foreground">Changes to your entries save as you make them.</p>
          )}
        </div>
        <ErrorAlert error={noWorkAction.error} />
        <ErrorAlert error={submitAction.error} />
      </div>
    </div>
  );
}
