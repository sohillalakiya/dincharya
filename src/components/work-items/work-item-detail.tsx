import type { WorkItemDetail } from "@/server/queries/work-items";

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

/** Coloured chips, no remove button yet (Task 4.8 adds the tag input and a remove control here). */
export function WorkItemTags({ tags }: { tags: WorkItemDetail["tags"] }) {
  if (tags.length === 0) return <p className="text-sm text-muted-foreground">No tags.</p>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t.id} style={{ backgroundColor: t.color }} className="rounded-full px-2.5 py-1 text-xs text-white">
          {t.name}
        </span>
      ))}
    </div>
  );
}

/** Original/current estimate, days worked and the over-estimate badge; no Re-estimate action yet (Task 4.7). */
export function WorkItemEstimatePanel({ item }: { item: WorkItemDetail }) {
  return (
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

/** Newest first; no add-comment/progress box yet (Task 4.7). */
export function WorkItemNotes({ notes }: { notes: WorkItemDetail["notes"] }) {
  if (notes.length === 0) return <p className="text-sm text-muted-foreground">No notes yet.</p>;
  return (
    <ul className="flex flex-col gap-3">
      {notes.map((note) => (
        <li key={note.id} className="rounded-lg border border-border p-3 text-sm">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-medium uppercase">{note.kind}</span>
            <span>
              {note.authorName} · {note.createdAt.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 whitespace-pre-wrap">{note.body}</p>
          {(note.oldEstimateDays !== null || note.newEstimateDays !== null) && (
            <p className="mt-1 text-xs text-muted-foreground">
              {note.oldEstimateDays} → {note.newEstimateDays} days
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * The full read-only detail page layout (R10: Task 4.4 builds the shell; 4.5-4.8 extend this same
 * file with quick status/assignee change, cancel/un-cancel, edit, delete, re-estimate, the
 * add-note box and the tag input).
 */
export function WorkItemDetailView({ item }: { item: WorkItemDetail }) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <WorkItemHeader item={item} />

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Tags</h2>
        <WorkItemTags tags={item.tags} />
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
        <WorkItemNotes notes={item.notes} />
      </section>
    </div>
  );
}
