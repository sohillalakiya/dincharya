"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EodForm } from "@/components/today/eod-form";
import { RaiseBlockerDialog } from "@/components/blockers/raise-blocker-dialog";
import { errorMessage } from "@/lib/action-errors";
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
import type { ActionResult } from "@/server/result";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/** Same pattern as `work-items-list.tsx`/`work-item-detail.tsx`: runs an action with a submitting flag, refreshes the page on success, keeps the error message on failure. */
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

function OverEstimateBadge({ overEstimate }: { overEstimate: boolean }) {
  if (!overEstimate) return null;
  return <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive">Over estimate</span>;
}

function BlockedBadge({ blocked }: { blocked: boolean }) {
  if (!blocked) return null;
  return <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive">Blocked</span>;
}

/**
 * One suggestion row: keep (`addEntryAction`) and drop. Drop is purely a client-side dismissal of
 * this row for the current render — there is no `dropSuggestionAction`. `getSuggestions` recomputes
 * "still in_progress, not already in today's plan" from scratch on every load, so nothing
 * server-side needs to remember a drop: the item simply won't be suggested again once it's no
 * longer eligible, and if it's still eligible it's fine for it to reappear after a refresh (same as
 * leaving a browser tab and coming back the next day).
 */
function SuggestionRow({ item, projectId, onDropped }: { item: WorkItemSummary; projectId: string; onDropped: () => void }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <li className="flex flex-col gap-1 rounded border border-border p-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm">
          {item.title} <span className="text-xs text-muted-foreground">({item.type})</span>
        </span>
        <div className="flex gap-1.5">
          <Button
            type="button"
            size="sm"
            disabled={submitting}
            onClick={() => run(() => addEntryAction({ projectId, workItemId: item.id }))}
          >
            Keep
          </Button>
          <Button type="button" variant="outline" size="sm" disabled={submitting} onClick={onDropped}>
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
  const { run, submitting, error } = useActionRunner();

  return (
    <li className="flex flex-col gap-1 rounded border border-border p-2">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span className="text-sm">
            <span className="font-mono text-xs text-muted-foreground">#{item.number}</span> {item.title}
          </span>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <span>{item.type}</span>
            <span>{item.priority}</span>
            <span>
              {item.daysWorked}/{item.estimateDays} days
            </span>
            {item.tags.map((t) => (
              <span key={t.id} style={{ backgroundColor: t.color }} className="rounded-full px-2 py-0.5 text-white">
                {t.name}
              </span>
            ))}
            <OverEstimateBadge overEstimate={item.overEstimate} />
          </div>
        </div>
        <Button
          type="button"
          size="sm"
          disabled={submitting}
          onClick={async () => {
            const result = await run(() => addEntryAction({ projectId, workItemId: item.id }));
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
 * second one just for this read. Deliberately does not reuse `useActionRunner`: that helper calls
 * `router.refresh()` on success, which is right for a mutation but wrong for a search (it would
 * re-fetch and re-render the whole page on every query).
 */
function SearchBox({ projectId, date }: { projectId: string; date: string }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlannableItemSummary[]>([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search() {
    setSearching(true);
    setError(null);
    const result = await searchPlannableItemsAction({ projectId, q: query, date });
    setSearching(false);
    if (result.ok) setResults(result.data);
    else setError(errorMessage(result));
  }

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        void search();
      }}
    >
      <div className="flex gap-2">
        <input
          className={`${INPUT_CLASS} flex-1`}
          placeholder="Search by number, title or tag"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit" disabled={searching || query.trim().length === 0}>
          Search
        </Button>
      </div>
      <ErrorAlert error={error} />
      {results.length > 0 && (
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
      )}
    </form>
  );
}

/** One today's-entries row: title, today-note (editable), a done toggle, remove, and up/down reordering. */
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
  const { run, submitting, error } = useActionRunner();
  const [note, setNote] = useState(entry.todayNote ?? "");

  return (
    <li className="flex flex-col gap-1.5 rounded border border-border p-2">
      <div className="flex items-start justify-between gap-2">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={entry.status === "done"}
            disabled={closed || submitting}
            onChange={(e) => run(() => setEntryDoneAction({ entryId: entry.id, done: e.target.checked }))}
          />
          {entry.title}
          <BlockedBadge blocked={entry.blocked} />
        </label>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon-xs"
            aria-label="Move up"
            disabled={closed || reorderBusy || !onMoveUp}
            onClick={onMoveUp}
          >
            ↑
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-xs"
            aria-label="Move down"
            disabled={closed || reorderBusy || !onMoveDown}
            onClick={onMoveDown}
          >
            ↓
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={closed || submitting}
            onClick={() => run(() => removeEntryAction({ entryId: entry.id }))}
          >
            Remove
          </Button>
        </div>
      </div>
      <label className="flex flex-col gap-1 text-xs text-muted-foreground">
        Today&apos;s note
        <input
          className={INPUT_CLASS}
          value={note}
          disabled={closed}
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => {
            const next = note.trim().length > 0 ? note : null;
            if (next !== entry.todayNote) run(() => setTodayNoteAction({ entryId: entry.id, todayNote: next }));
          }}
        />
      </label>
      <RaiseBlockerDialog workItemId={entry.workItemId} />
      <ErrorAlert error={error} />
    </li>
  );
}

/**
 * Today's entries, in `position` order. Reordering (screens.md says "drag to reorder") is done with
 * up/down buttons instead: this project has no drag-and-drop library yet, and pulling one in is out
 * of scope for this task, so plain buttons calling the same `reorderEntriesAction` are the simplest
 * substitute that doesn't block on it.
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
  const { run, submitting, error } = useActionRunner();

  function move(index: number, direction: -1 | 1) {
    if (!dayPlanId) return;
    const target = index + direction;
    if (target < 0 || target >= entries.length) return;
    const entryIds = entries.map((e) => e.id);
    [entryIds[index], entryIds[target]] = [entryIds[target], entryIds[index]];
    run(() => reorderEntriesAction({ dayPlanId, entryIds }));
  }

  if (entries.length === 0) {
    return <p className="text-sm text-muted-foreground">No plan entries yet.</p>;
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
 * The interactive "Morning plan (per project)" panel (screens.md), scoped to this task: suggestions
 * (keep/drop), the "Pick work item" search, today's entries (note/done/remove/reorder, plus a
 * "blocked" badge and "Raise blocker" action per entry, Task 6.4), "No work on this project today",
 * and "Submit plan". The "+ New work item" button (Task 5.5) is rendered as a sibling by
 * `today-sections.tsx` instead, rather than reworking this component's own internals.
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
  const { run: runNoWork, submitting: noWorkSubmitting, error: noWorkError } = useActionRunner();
  const { run: runSubmit, submitting: submitSubmitting, error: submitError } = useActionRunner();
  const [droppedIds, setDroppedIds] = useState<Set<string>>(new Set());

  const noWork = dayPlan?.noWork ?? false;
  // A day closed by a real EOD submission blocks further plan edits (functionality.md "Edit
  // windows"). "No work" also sets `eod_submitted_at`, but that's not this kind of close — the
  // member must still be able to reach the checkbox below to undo it, so `noWork` days aren't
  // treated as closed here.
  const closed = !!dayPlan?.eodSubmittedAt && !noWork;
  const visibleSuggestions = suggestions.filter((s) => !droppedIds.has(s.id));

  return (
    <div className="mt-2 flex flex-col gap-4">
      {!noWork && visibleSuggestions.length > 0 && (
        <section className="flex flex-col gap-1.5">
          <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Suggestions</h3>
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

      {!noWork && (
        <section className="flex flex-col gap-1.5">
          <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Pick work item</h3>
          <SearchBox projectId={projectId} date={date} />
        </section>
      )}

      <section className="flex flex-col gap-1.5">
        <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Today&apos;s entries</h3>
        {noWork ? (
          <p className="text-sm text-muted-foreground">No work on this project today.</p>
        ) : (
          <EntriesList entries={entries} dayPlanId={dayPlan?.id ?? null} closed={closed} />
        )}
      </section>

      {dayPlan?.planSubmittedAt && !noWork && (
        <section className="flex flex-col gap-1.5 border-t border-border pt-3">
          <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">End of day</h3>
          <EodForm dayPlanId={dayPlan.id} eodSubmittedAt={dayPlan.eodSubmittedAt} entries={entries} />
        </section>
      )}

      <section className="flex flex-col gap-2 border-t border-border pt-3">
        <label className="flex items-center gap-1.5 text-sm">
          <input
            type="checkbox"
            checked={noWork}
            disabled={noWorkSubmitting}
            onChange={(e) =>
              runNoWork(() => (e.target.checked ? markNoWorkAction({ projectId }) : undoNoWorkAction({ projectId })))
            }
          />
          No work on this project today
        </label>
        <ErrorAlert error={noWorkError} />

        {!noWork && (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              disabled={closed || submitSubmitting}
              onClick={() => runSubmit(() => submitPlanAction({ projectId }))}
            >
              Submit plan
            </Button>
            {dayPlan?.planSubmittedAt && (
              <span className="text-xs text-muted-foreground">
                Submitted
                {dayPlan.latePlan && (
                  <span className="ml-1.5 rounded-full bg-destructive/10 px-2 py-0.5 text-destructive">late</span>
                )}
              </span>
            )}
          </div>
        )}
        <ErrorAlert error={submitError} />
      </section>
    </div>
  );
}
