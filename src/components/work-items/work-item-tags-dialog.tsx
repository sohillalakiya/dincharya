"use client";

import { useId, useState } from "react";
import { FormError } from "@/components/register/form-error";
import { TagInput } from "@/components/tag-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { TAG_COLORS } from "@/lib/tags";
import { useAction } from "@/lib/use-action";
import { setItemTagsAction } from "@/server/actions/tags";

type Tag = { id: string; name: string; color: string };

/**
 * The Work items list's "Edit tags" (`workItem.tag`: any project member or WS admin). Each add or
 * remove saves at once, the same as "Edit tags" on the item page, so Done only closes the dialog.
 */
export function WorkItemTagsDialog({
  item,
  itemKey,
  workspaceId,
  open,
  onOpenChange,
}: {
  item: { id: string; tags: Tag[] };
  itemKey: string;
  workspaceId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { run, submitting, error, clearError } = useAction();
  const inputId = useId();
  // The names being edited, kept here so a change shows at once instead of after the page refresh.
  const [names, setNames] = useState<string[]>([]);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setNames(item.tags.map((t) => t.name));
      clearError();
    }
  }

  async function save(next: string[]) {
    const previous = names;
    setNames(next);
    const result = await run(() => setItemTagsAction({ workItemId: item.id, names: next }), { success: "Tags updated" });
    if (!result.ok) setNames(previous);
  }

  // New names have no tag (or colour) until the server creates them: show them in the default colour.
  const editedTags = names.map(
    (name) => item.tags.find((t) => t.name.toLowerCase() === name.toLowerCase()) ?? { id: name, name, color: TAG_COLORS[0] },
  );

  return (
    <Dialog open={open} onOpenChange={(next) => !submitting && onOpenChange(next)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Tags for {itemKey}</DialogTitle>
          <DialogDescription>Each change saves straight away.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-1.5">
          <Label htmlFor={inputId}>Tags</Label>
          <TagInput id={inputId} workspaceId={workspaceId} value={editedTags} busy={submitting} onChange={save} />
        </div>
        <FormError error={error} />
        <DialogFooter>
          <Button type="button" variant="outline" disabled={submitting} onClick={() => onOpenChange(false)}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
