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

/**
 * The payload of the instant work-item notifications (blockers, assignment, notes). Each is a
 * snapshot taken when it was sent (D3, user's call 2026-12-10): the item's title, who acted, and for
 * blockers and notes the text excerpt. Rows sent before 2026-12-10 carry only `projectKey` and
 * `number`, so every field is optional and the summary falls back to the bare key.
 */
export type WorkItemPayload = {
  workItemId?: string;
  projectKey?: string;
  number?: number;
  title?: string;
  actorName?: string;
  noteKind?: string;
  excerpt?: string;
};

/** Longest excerpt a notification stores, in characters, ellipsis included. */
export const EXCERPT_LENGTH = 140;

/** One line of `text` for a notification: whitespace flattened, cut at `EXCERPT_LENGTH` with an ellipsis. */
export function excerpt(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length <= EXCERPT_LENGTH ? flat : `${flat.slice(0, EXCERPT_LENGTH - 1).trimEnd()}…`;
}

function itemRef(payload: WorkItemPayload): string {
  const ref = payload.projectKey && payload.number !== undefined ? `${payload.projectKey}-${payload.number}` : "a work item";
  return payload.title ? `${ref} ${payload.title}` : ref;
}

/** What `work_item_noted` says the author did, by note kind. */
const NOTED_VERB: Record<string, string> = {
  comment: "commented on",
  progress: "added a progress note on",
  re_estimate: "re-estimated",
  overrun: "added an overrun note on",
};

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** The bell's one-line summary for a notification, from its payload alone. */
export function summarizeNotification(type: string, payload: unknown): string {
  const p = (payload ?? {}) as Record<string, unknown>;
  const w = p as WorkItemPayload;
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
      return w.actorName ? `${w.actorName} raised a blocker on ${itemRef(w)}` : `Blocker raised on ${itemRef(w)}`;
    case "blocker_resolved":
      return w.actorName ? `${w.actorName} resolved the blocker on ${itemRef(w)}` : `Blocker resolved on ${itemRef(w)}`;
    case "work_item_assigned":
      return w.actorName ? `${w.actorName} assigned you ${itemRef(w)}` : `Assigned to you: ${itemRef(w)}`;
    case "work_item_noted": {
      const verb = w.noteKind ? NOTED_VERB[w.noteKind] : undefined;
      return w.actorName && verb ? `${w.actorName} ${verb} ${itemRef(w)}` : `New note on ${itemRef(w)}`;
    }
    default:
      return "Notification";
  }
}

/** The bell's second line: the blocker text or note excerpt, when the notification has one. */
export function notificationDetail(type: string, payload: unknown): string | null {
  if (type !== "blocker_raised" && type !== "work_item_noted") return null;
  const text = (payload as WorkItemPayload | null)?.excerpt;
  return typeof text === "string" && text.length > 0 ? text : null;
}
