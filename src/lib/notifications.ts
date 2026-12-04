/**
 * Notification payload shapes and the one-line summary the bell shows. Pure: no database access, so
 * the scheduler (writing payloads), the bell query (summaries) and the bell UI (expanding a digest)
 * all share one definition.
 */

export type NotificationType =
  | "plan_missing"
  | "plan_reminder"
  | "eod_digest"
  | "blocker_raised"
  | "blocker_resolved"
  | "work_item_assigned"
  | "work_item_noted";

export type DigestMember = { userId: string; name: string };

export type DigestUnfinishedEntry = {
  userId: string;
  name: string;
  workItemId: string;
  number: number;
  title: string;
  status: "partial" | "not_done";
  eodNote: string | null;
};

export type DigestOpenBlocker = {
  blockerId: string;
  workItemId: string;
  number: number;
  title: string;
  description: string;
  raisedByName: string;
  raisedOn: string;
};

export type DigestOverEstimateItem = {
  workItemId: string;
  number: number;
  title: string;
  originalEstimateDays: number | null;
  estimateDays: number;
  daysWorked: number;
  latestOverrunReason: string | null;
};

/** The digest's sections. Only non-empty sections are present (see `buildDigest`). */
export type DigestPayload = {
  noPlan?: DigestMember[];
  missingEod?: DigestMember[];
  unfinished?: DigestUnfinishedEntry[];
  openBlockers?: DigestOpenBlocker[];
  overEstimate?: DigestOverEstimateItem[];
};

/** What every scheduled notification carries: which project and which day it is about. */
export type ScheduledContext = {
  projectId: string;
  projectKey: string;
  projectName: string;
  wsSlug: string;
  date: string;
};

export type PlanMissingPayload = ScheduledContext & { members: DigestMember[] };
export type PlanReminderPayload = ScheduledContext;
export type EodDigestPayload = ScheduledContext & DigestPayload;

/** The payload of the instant work-item notifications (blockers, assignment, notes). */
type WorkItemPayload = { projectKey?: string; number?: number };

function itemRef(payload: WorkItemPayload, title: string | undefined): string {
  const ref = payload.projectKey && payload.number !== undefined ? `${payload.projectKey}-${payload.number}` : "a work item";
  return title ? `${ref} ${title}` : ref;
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/**
 * The bell's one-line summary for a notification. `workItemTitle` is the title of the work item the
 * payload's `workItemId` points at, when the caller looked it up (payloads of the instant types
 * store only the item's key and number).
 */
export function summarizeNotification(type: string, payload: unknown, workItemTitle?: string): string {
  const p = (payload ?? {}) as Record<string, unknown>;
  switch (type) {
    case "plan_missing": {
      const members = Array.isArray(p.members) ? p.members.length : 0;
      return `${p.projectKey}: ${plural(members, "member has", "members have")} no plan for ${p.date}`;
    }
    case "plan_reminder":
      return `${p.projectKey}: submit your plan for ${p.date}`;
    case "eod_digest":
      return `${p.projectKey}: end-of-day digest for ${p.date}`;
    case "blocker_raised":
      return `Blocker raised on ${itemRef(p, workItemTitle)}`;
    case "blocker_resolved":
      return `Blocker resolved on ${itemRef(p, workItemTitle)}`;
    case "work_item_assigned":
      return `Assigned to you: ${itemRef(p, workItemTitle)}`;
    case "work_item_noted":
      return `New note on ${itemRef(p, workItemTitle)}`;
    default:
      return "Notification";
  }
}
