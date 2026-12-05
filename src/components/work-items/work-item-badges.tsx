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

const STATUS_CLASS: Record<WorkItemStatus, string> = {
  open: "border-border bg-background text-foreground",
  in_progress: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  done: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  cancelled: "bg-muted text-muted-foreground line-through",
};

const PRIORITY_CLASS: Record<WorkItemPriority, string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  low: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status }: { status: WorkItemStatus }) {
  return <Badge className={STATUS_CLASS[status]}>{STATUS_LABELS[status]}</Badge>;
}

export function PriorityBadge({ priority }: { priority: WorkItemPriority }) {
  return <Badge className={PRIORITY_CLASS[priority]}>{PRIORITY_LABELS[priority]}</Badge>;
}

export function TypeBadge({ type }: { type: WorkItemType }) {
  return <Badge variant="outline">{TYPE_LABELS[type]}</Badge>;
}

export function OverEstimateBadge() {
  return <Badge variant="destructive">Over estimate</Badge>;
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
