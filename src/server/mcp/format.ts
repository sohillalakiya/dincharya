import { formatDateTime, formatTime } from "@/lib/format";
import type { BoardDay, BoardEntry } from "@/server/board/day";
import type { PlannableItemSummary } from "@/server/queries/plannable";
import type { DayPlanSummary, EntryView, TodayView } from "@/server/queries/today";
import type { WorkItemDetail, WorkItemListRow } from "@/server/queries/work-items";

// Compact, assistant-friendly shapes of the app's read models: work items as `KEY-12` with their id,
// tags by name, instants in the workspace's local time, and nothing the assistant can't use (UI flags).

const tagNames = (tags: { name: string }[]) => tags.map((t) => t.name);
const itemRef = (key: string, number: number) => `${key}-${number}`;

/** Where a day plan stands, in one word. */
export function planStatus(dayPlan: DayPlanSummary | null): string {
  if (!dayPlan) return "not_started";
  if (dayPlan.noWork) return "no_work";
  if (dayPlan.eodSubmittedAt) return "eod_submitted";
  if (dayPlan.planSubmittedAt) return dayPlan.latePlan ? "plan_submitted_late" : "plan_submitted";
  return "draft";
}

function entry(key: string, e: EntryView) {
  return {
    entryId: e.id,
    item: itemRef(key, e.number),
    workItemId: e.workItemId,
    title: e.title,
    type: e.type,
    priority: e.priority,
    status: e.status,
    todayNote: e.todayNote,
    eodNote: e.eodNote,
    estimateDays: e.estimateDays,
    daysWorked: e.daysWorked,
    overEstimate: e.overEstimate,
    blocked: e.blocked,
    tags: tagNames(e.tags),
  };
}

function plannable(key: string, i: PlannableItemSummary) {
  return {
    item: itemRef(key, i.number),
    workItemId: i.id,
    title: i.title,
    type: i.type,
    priority: i.priority,
    estimateDays: i.estimateDays,
    daysWorked: i.daysWorked,
    overEstimate: i.overEstimate,
    tags: tagNames(i.tags),
  };
}

export function formatToday(view: TodayView) {
  return {
    workspaces: view.map(({ workspace: w, projects }) => ({
      workspace: w.slug,
      name: w.name,
      timezone: w.timezone,
      date: w.date,
      isToday: w.date === w.today,
      isWorkingDay: w.isWorkingDay,
      holiday: w.holidayName,
      myLeave: w.leave,
      planDue: formatTime(w.planDue, w.timezone),
      eodDue: formatTime(w.eodDue, w.timezone),
      projects: projects.map((p) => ({
        project: `${w.slug}/${p.project.key}`,
        name: p.project.name,
        projectId: p.project.id,
        dayPlanId: p.dayPlan?.id ?? null,
        plan: planStatus(p.dayPlan),
        planSubmittedAt: p.dayPlan?.planSubmittedAt ? formatDateTime(p.dayPlan.planSubmittedAt, w.timezone) : null,
        eodSubmittedAt: p.dayPlan?.eodSubmittedAt ? formatDateTime(p.dayPlan.eodSubmittedAt, w.timezone) : null,
        entries: p.entries.map((e) => entry(p.project.key, e)),
        suggestions: p.suggestions.map((s) => ({ item: itemRef(p.project.key, s.number), workItemId: s.id, title: s.title, type: s.type, tags: tagNames(s.tags) })),
        myOpenItems: p.myOpenItems.items.map((i) => plannable(p.project.key, i)),
        myOpenItemsTotal: p.myOpenItems.total,
        yesterdayEodPending: p.yesterday
          ? { date: p.yesterday.date, dayPlanId: p.yesterday.dayPlan.id, entries: p.yesterday.entries.map((e) => entry(p.project.key, e)) }
          : null,
      })),
    })),
  };
}

export function formatPlannable(key: string, items: PlannableItemSummary[]) {
  return { items: items.map((i) => plannable(key, i)) };
}

export function formatWorkItemList(key: string, rows: WorkItemListRow[], limit: number) {
  return {
    total: rows.length,
    shown: Math.min(rows.length, limit),
    items: rows.slice(0, limit).map((r) => ({
      item: itemRef(key, r.number),
      workItemId: r.id,
      title: r.title,
      type: r.type,
      priority: r.priority,
      status: r.status,
      assignee: r.assigneeName,
      estimateDays: r.estimateDays,
      daysWorked: r.daysWorked,
      overEstimate: r.overEstimate,
      tags: tagNames(r.tags),
      notSubmitted: r.notSubmitted,
    })),
  };
}

const RECENT = 30;

export function formatWorkItem(key: string, d: WorkItemDetail, timeZone: string) {
  return {
    item: itemRef(key, d.number),
    workItemId: d.id,
    title: d.title,
    description: d.description,
    type: d.type,
    priority: d.priority,
    status: d.status,
    assignee: d.assigneeName,
    reporter: d.reporterName,
    estimateDays: d.estimateDays,
    originalEstimateDays: d.originalEstimateDays,
    daysWorked: d.daysWorked,
    overEstimate: d.overEstimate,
    completedAt: d.completedAt ? formatDateTime(d.completedAt, timeZone) : null,
    notSubmitted: d.notSubmitted,
    tags: tagNames(d.tags),
    blockers: d.blockers.map((b) => ({
      blockerId: b.id,
      description: b.description,
      raisedBy: b.raisedByName,
      raisedAt: formatDateTime(b.raisedAt, timeZone),
      resolved: b.resolvedAt !== null,
      resolvedBy: b.resolvedByName,
    })),
    dailyLog: d.dailyLog.slice(-RECENT).map((l) => ({
      date: l.date,
      member: l.memberName,
      todayNote: l.todayNote,
      eodStatus: l.eodStatus,
      eodNote: l.eodNote,
      itemCompleted: l.itemCompleted,
    })),
    dailyLogTotal: d.dailyLog.length,
    notes: d.notes.slice(-RECENT).map((n) => ({
      kind: n.kind,
      author: n.authorName,
      at: formatDateTime(n.createdAt, timeZone),
      body: n.body,
      ...(n.newEstimateDays !== null ? { oldEstimateDays: n.oldEstimateDays, newEstimateDays: n.newEstimateDays } : {}),
    })),
    notesTotal: d.notes.length,
  };
}

function boardEntry(key: string, e: BoardEntry) {
  return {
    item: itemRef(key, e.number),
    title: e.title,
    type: e.type,
    status: e.status,
    todayNote: e.todayNote,
    eodNote: e.eodNote,
    itemCompleted: e.itemCompleted,
    estimateDays: e.estimateDays,
    daysWorked: e.daysWorked,
    overEstimate: e.overEstimate,
    tags: tagNames(e.tags),
  };
}

export function formatBoardDay(key: string, b: BoardDay) {
  const tz = b.calendar.timezone;
  const blocker = (x: BoardDay["openBlockers"][number]) => ({
    blockerId: x.id,
    item: itemRef(key, x.workItemNumber),
    title: x.workItemTitle,
    description: x.description,
    raisedBy: x.raisedByName,
    raisedAt: formatDateTime(x.raisedAt, tz),
  });
  return {
    date: b.date,
    isToday: b.calendar.isToday,
    isWorkingDay: b.calendar.isWorkingDay,
    holiday: b.calendar.holidayName,
    planDue: formatTime(b.calendar.planDue, tz),
    eodDue: formatTime(b.calendar.eodDue, tz),
    counts: b.counts,
    members: b.members.map((m) => ({
      name: m.name,
      role: m.role,
      plan: m.planState,
      eod: m.eodState,
      leave: m.leavePart,
      entries: m.entries.map((e) => boardEntry(key, e)),
      openBlockers: m.openBlockers.map(blocker),
    })),
    overEstimate: b.overEstimate.map((o) => ({
      item: itemRef(key, o.number),
      title: o.title,
      estimateDays: o.estimateDays,
      originalEstimateDays: o.originalEstimateDays,
      daysWorked: o.daysWorked,
      assignee: o.assigneeName,
      latestOverrunReason: o.latestOverrunReason,
    })),
    openBlockers: b.openBlockers.map(blocker),
  };
}
