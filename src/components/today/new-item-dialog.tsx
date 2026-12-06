"use client";

import { useId, useState } from "react";
import { TagInput } from "@/components/tag-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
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
import { createAndPlanWorkItemAction } from "@/server/actions/day-plans";

/**
 * "+ New work item" (screens.md): a dialog that creates a work item and adds it to today's plan in
 * one step. Fields are type, priority (medium unless changed), title, description, estimate and
 * optional tags. No assignee: `createAndPlanWorkItem` always assigns the item to the actor. Tags are saved with the item in one request, so an item is never left
 * without the tags it was created with. `useAction` refreshes the page on success, so the new entry
 * shows up in the picker's list.
 */
export function NewItemDialog({ projectId, workspaceId }: { projectId: string; workspaceId: string }) {
  const id = useId();
  const { run, submitting, error, clearError } = useAction();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<(typeof TYPE_OPTIONS)[number]>("task");
  const [priority, setPriority] = useState<(typeof PRIORITY_OPTIONS)[number]>("medium");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimateDays, setEstimateDays] = useState("1");
  const [tagNames, setTagNames] = useState<string[]>([]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(
      () =>
        createAndPlanWorkItemAction({
          projectId,
          type,
          title,
          description,
          estimateDays: Number(estimateDays),
          priority,
          tags: tagNames,
        }),
      { success: "Work item created and added to today's plan" },
    );
    if (!result.ok) return;
    setType("task");
    setPriority("medium");
    setTitle("");
    setDescription("");
    setEstimateDays("1");
    setTagNames([]);
    setOpen(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Never close mid-submit: the result would land on a closed dialog.
        if (submitting) return;
        if (next) clearError();
        setOpen(next);
      }}
    >
      <DialogTrigger render={<Button type="button" variant="outline" size="sm" />}>+ New work item</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>New work item</DialogTitle>
            <DialogDescription>It is assigned to you and added to today&apos;s plan for this project.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={`${id}-type`}>Type</Label>
              <NativeSelect
                id={`${id}-type`}
                className="w-full"
                value={type}
                onChange={(e) => setType(e.target.value as (typeof TYPE_OPTIONS)[number])}
              >
                {TYPE_OPTIONS.map((t) => (
                  <NativeSelectOption key={t} value={t}>
                    {TYPE_LABELS[t]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-priority`}>Priority</Label>
              <NativeSelect
                id={`${id}-priority`}
                className="w-full"
                value={priority}
                onChange={(e) => setPriority(e.target.value as (typeof PRIORITY_OPTIONS)[number])}
              >
                {PRIORITY_OPTIONS.map((p) => (
                  <NativeSelectOption key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-title`}>Title</Label>
            <Input id={`${id}-title`} required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-description`}>Description</Label>
            <Textarea
              id={`${id}-description`}
              required
              maxLength={10000}
              className="min-h-24"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-estimate`}>Estimate (days)</Label>
            <Input
              id={`${id}-estimate`}
              required
              type="number"
              min={0.5}
              max={60}
              step={0.5}
              className="w-32"
              value={estimateDays}
              onChange={(e) => setEstimateDays(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-tags`}>Tags</Label>
            <TagInput
              id={`${id}-tags`}
              workspaceId={workspaceId}
              value={tagNames.map((name) => ({ id: name, name, color: TAG_COLORS[0] }))}
              onChange={setTagNames}
              disabled={submitting}
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" disabled={submitting} />}>Cancel</DialogClose>
            <Button type="submit" loading={submitting}>
              Create
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
