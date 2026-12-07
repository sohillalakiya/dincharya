"use client";

import { PencilIcon } from "lucide-react";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { PRIORITY_LABELS, PRIORITY_OPTIONS, TYPE_LABELS, TYPE_OPTIONS } from "@/components/work-items/work-item-badges";
import { TAG_COLORS } from "@/lib/tags";
import { useAction } from "@/lib/use-action";
import { updateWorkItemAction } from "@/server/actions/work-items";
import type { WorkItemPriority, WorkItemType } from "@/server/queries/work-items";

export type EditableWorkItem = {
  id: string;
  title: string;
  description: string;
  type: WorkItemType;
  priority: WorkItemPriority;
  tags: { id: string; name: string; color: string }[];
};

/**
 * Edit a work item's title, description, type, priority and tags (`workItem.edit`: the reporter, the
 * project's leads, WS admins and the Super Admin; callers show it only to them). Tag changes wait for
 * Save like the other fields, and are saved with them in one step. Uncontrolled, it
 * renders its own "Edit" button (the item page). With `open`/`onOpenChange` it renders no button, so
 * a row menu can open it (the Work items list).
 */
export function WorkItemEditDialog({
  item,
  workspaceId,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
}: {
  item: EditableWorkItem;
  /** For the tag suggestions. */
  workspaceId: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const { run, submitting, error, clearError } = useAction();
  const [ownOpen, setOwnOpen] = useState(false);
  const controlled = controlledOpen !== undefined;
  const open = controlled ? controlledOpen : ownOpen;
  const setOpen = controlled ? (setControlledOpen ?? (() => {})) : setOwnOpen;

  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description);
  const [type, setType] = useState<WorkItemType>(item.type);
  const [priority, setPriority] = useState<WorkItemPriority>(item.priority);
  const [tagNames, setTagNames] = useState<string[]>(() => item.tags.map((t) => t.name));
  const ids = { title: useId(), description: useId(), type: useId(), priority: useId(), tags: useId() };
  // Start every edit from the item as it is now, not from an abandoned earlier draft. Done while
  // rendering (not in an effect) when the dialog goes from closed to open, so a menu-opened dialog
  // resets the same way a button-opened one does.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setTitle(item.title);
      setDescription(item.description);
      setType(item.type);
      setPriority(item.priority);
      setTagNames(item.tags.map((t) => t.name));
      clearError();
    }
  }

  // New names have no tag (or colour) until the server creates them: show them in the default colour.
  const editedTags = tagNames.map(
    (name) => item.tags.find((t) => t.name.toLowerCase() === name.toLowerCase()) ?? { id: name, name, color: TAG_COLORS[0] },
  );

  function onOpenChange(next: boolean) {
    if (submitting) return;
    setOpen(next);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {!controlled && (
        <DialogTrigger render={<Button type="button" variant="outline" size="sm" />}>
          <PencilIcon aria-hidden="true" />
          Edit
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-lg">
        <form
          className="grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const result = await run(() => updateWorkItemAction({ id: item.id, title, description, type, priority, tags: tagNames }), {
              success: "Work item updated",
            });
            if (result.ok) setOpen(false);
          }}
        >
          <DialogHeader>
            <DialogTitle>Edit work item</DialogTitle>
            <DialogDescription>Change the title, description, type, priority or tags.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.title}>Title</Label>
            <Input id={ids.title} required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.description}>Description</Label>
            <Textarea
              id={ids.description}
              required
              maxLength={10000}
              className="min-h-28"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor={ids.type}>Type</Label>
              <NativeSelect id={ids.type} className="w-full" value={type} onChange={(e) => setType(e.target.value as WorkItemType)}>
                {TYPE_OPTIONS.map((t) => (
                  <NativeSelectOption key={t} value={t}>
                    {TYPE_LABELS[t]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={ids.priority}>Priority</Label>
              <NativeSelect
                id={ids.priority}
                className="w-full"
                value={priority}
                onChange={(e) => setPriority(e.target.value as WorkItemPriority)}
              >
                {PRIORITY_OPTIONS.map((p) => (
                  <NativeSelectOption key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={ids.tags}>Tags</Label>
            <TagInput id={ids.tags} workspaceId={workspaceId} value={editedTags} disabled={submitting} onChange={setTagNames} />
          </div>
          <FormError error={error} />
          <DialogFooter>
            <Button type="button" variant="outline" disabled={submitting} onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
