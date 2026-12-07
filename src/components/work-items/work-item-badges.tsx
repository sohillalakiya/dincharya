import { InkTag } from "@/components/ink-tag";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { WorkItemListRow } from "@/server/queries/work-items";

type WorkItemType = WorkItemListRow["type"];
type WorkItemPriority = WorkItemListRow["priority"];
type WorkItemStatus = WorkItemListRow["status"];

// The schema's enum values, in the order the forms and filters offer them. Options keep these raw
// values (the server actions and the URL filters take them); only the visible text uses the labels.
export const TYPE_OPTIONS = ["task", "bug", "feature", "improvement", "research", "support"] as const;
export const PRIORITY_OPTIONS = ["high", "medium", "low"] as const;
export const STATUS_OPTIONS = ["open", "in_progress", "done", "cancelled"] as const;

export const TYPE_LABELS: Record<WorkItemType, string> = {
  task: "Task",
  bug: "Bug",
  feature: "Feature",
  improvement: "Improvement",
  research: "Research",
  support: "Support",
};

export const PRIORITY_LABELS: Record<WorkItemPriority, string> = { high: "High", medium: "Medium", low: "Low" };

export const STATUS_LABELS: Record<WorkItemStatus, string> = {
  open: "Open",
  in_progress: "In progress",
  done: "Done",
  cancelled: "Cancelled",
};

/** "re_estimate" → "Re estimate": for free-form enum strings (note kinds, EOD statuses) with no label map. */
export function humanize(value: string): string {
  const spaced = value.replace(/_/g, " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

type Tone = React.ComponentProps<typeof InkTag>["tone"];

// Stamps are outlined InkTags, never filled chips: indigo while work is under way, green once done,
// cancelled struck through in pencil grey; high priority in calendar red, medium in saffron (caution).
const STATUS_TONE: Record<WorkItemStatus, Tone> = { open: "plain", in_progress: "indigo", done: "success", cancelled: "plain" };
const PRIORITY_TONE: Record<WorkItemPriority, Tone> = { high: "red", medium: "saffron", low: "plain" };

export function StatusBadge({ status }: { status: WorkItemStatus }) {
  return (
    <InkTag tone={STATUS_TONE[status]} className={cn(status === "open" && "text-foreground", status === "cancelled" && "line-through")}>
      {STATUS_LABELS[status]}
    </InkTag>
  );
}

export function PriorityBadge({ priority }: { priority: WorkItemPriority }) {
  return <InkTag tone={PRIORITY_TONE[priority]}>{PRIORITY_LABELS[priority]}</InkTag>;
}

export function TypeBadge({ type }: { type: WorkItemType }) {
  return <InkTag>{TYPE_LABELS[type]}</InkTag>;
}

export function OverEstimateBadge() {
  return <InkTag tone="red">Over estimate</InkTag>;
}

/** On an item created from Today that is in no submitted plan yet: only its creator sees it. */
export function NotSubmittedBadge() {
  return <InkTag tone="saffron">Not submitted</InkTag>;
}

/** A tag as an outline badge with its colour as a dot, so every tag colour stays readable on light and dark. */
export function TagBadge({ name, color, className, children }: { name: string; color: string; className?: string; children?: React.ReactNode }) {
  return (
    <Badge variant="outline" className={cn("gap-1.5 bg-background", className)}>
      <span aria-hidden="true" style={{ backgroundColor: color }} className="size-2 shrink-0 rounded-full" />
      {name}
      {children}
    </Badge>
  );
}
