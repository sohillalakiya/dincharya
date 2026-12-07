"use client";

import { ConfirmAction } from "@/components/confirm-action";
import { useAction } from "@/lib/use-action";
import { deleteWorkItemAction } from "@/server/actions/work-items";

/** What deleting a work item does, shown in every Delete confirmation. */
export const DELETE_ITEM_DESCRIPTION =
  "It leaves the work items list and any day plan whose EOD update isn't submitted yet. Its past plan and EOD history is hidden from the board and summary. This can't be undone.";

/**
 * Deletes one work item after asking (`ConfirmAction`), with a toast for the outcome and a refresh
 * on success. Render it only for an actor the server said may delete the item. With `open` and
 * `onOpenChange` it is just the dialog, for a row menu; otherwise it brings its own button.
 */
export function DeleteWorkItem({
  id,
  itemKey,
  label = "Delete",
  ariaLabel,
  variant,
  size,
  className,
  open,
  onOpenChange,
}: {
  id: string;
  /** `KEY-number`, for the dialog's title. */
  itemKey: string;
  label?: string;
  ariaLabel?: string;
  variant?: "destructive" | "outline" | "default";
  size?: "default" | "sm" | "xs";
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const { run, submitting } = useAction();
  return (
    <ConfirmAction
      label={label}
      ariaLabel={ariaLabel}
      title={`Delete ${itemKey}?`}
      description={DELETE_ITEM_DESCRIPTION}
      confirmLabel="Delete work item"
      variant={variant}
      size={size}
      className={className}
      disabled={submitting}
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={() => run(() => deleteWorkItemAction({ id }), { success: "Work item deleted" })}
    />
  );
}
