"use client";

import { FormError } from "@/components/register/form-error";
import { useId, useRef, useState } from "react";
import { toast } from "sonner";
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
import { addEntryAction, createAndPlanWorkItemAction } from "@/server/actions/day-plans";
import { createWorkItemAction } from "@/server/actions/work-items";
import type { ActiveProjectMember } from "@/server/queries/work-items";

/**
 * "+ New work item" (screens.md). Before the plan is submitted it offers two buttons (user's call,
 * 2026-12-08): **Create & add to plan** creates the item and adds it to today's draft plan in one
 * step, and **Create only** just creates it (assigned to the member, private to them until it is in a
 * submitted plan), to be picked later from "Your open items". Once the plan is submitted it only creates the item, then asks
 * whether to add it to the submitted plan ("Add to plan & submit") or leave it ("Not now"): adding to
 * a submitted plan shows on the lead's board straight away, so it must be the member's own choice,
 * never a side effect of creating an item (user's call, 2026-12-07). Fields are type, priority (medium unless changed), assignee,
 * title, description, estimate and tags. The assignee starts as the member; picking someone else
 * (F1, user's call 2026-12-10) swaps both buttons for **Create & assign**: the item is shared at once
 * and offered on that person's Today, and the creator plans nothing. Tags are saved with the item in one request, so an item is never left
 * without the tags it was created with. `useAction` refreshes the page on success, so the new entry
 * shows up in the picker's list.
 */
export function NewItemDialog({
  projectId,
  workspaceId,
  projectKey,
  planSubmitted,
  members,
  currentUserId,
}: {
  projectId: string;
  workspaceId: string;
  projectKey: string;
  /** Today's plan for this project is already submitted: create only, then offer to add it. */
  planSubmitted: boolean;
  /** The project's active members, for the Assignee select. */
  members: ActiveProjectMember[];
  currentUserId: string;
}) {
  const id = useId();
  const { run, submitting, error, clearError } = useAction();
  const add = useAction();
  const [open, setOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  // Which button's request is running, so only that one shows the spinner.
  const [pending, setPending] = useState<"plan" | "create-only" | "assign" | null>(null);
  // The item just created while the plan was already submitted, waiting for "Add to plan & submit".
  const [created, setCreated] = useState<{ id: string; number: number } | null>(null);
  const [type, setType] = useState<(typeof TYPE_OPTIONS)[number]>("task");
  const [priority, setPriority] = useState<(typeof PRIORITY_OPTIONS)[number]>("medium");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimateDays, setEstimateDays] = useState("1");
  const [tagNames, setTagNames] = useState<string[]>([]);
  const [assigneeId, setAssigneeId] = useState(currentUserId);
  const assignee = members.find((m) => m.userId === assigneeId);
  const forSomeoneElse = assigneeId !== currentUserId;
  // Tags are required on create (user's call, 2026-12-08); checked here so the form says so before sending.
  const [tagsError, setTagsError] = useState<string | null>(null);

  function resetForm() {
    setType("task");
    setPriority("medium");
    setTitle("");
    setDescription("");
    setEstimateDays("1");
    setTagNames([]);
    setTagsError(null);
    setAssigneeId(currentUserId);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await create(forSomeoneElse ? "assign" : planSubmitted ? "create-only" : "plan");
  }

  /** **Create only** is a plain button (so Enter keeps meaning "Create & add to plan"); it runs the same browser checks first. */
  async function handleCreateOnly() {
    if (!formRef.current?.reportValidity()) return;
    await create("create-only");
  }

  async function create(intent: "plan" | "create-only" | "assign") {
    if (tagNames.length === 0) {
      setTagsError("Add at least one tag: type its name and press Enter, or pick one.");
      document.getElementById(`${id}-tags`)?.focus();
      return;
    }
    const fields = { projectId, type, title, description, estimateDays: Number(estimateDays), priority, tags: tagNames };

    setPending(intent);
    try {
      if (intent === "assign") {
        // Shared at once and offered on the assignee's Today; nothing goes in the creator's plan.
        const result = await run(() => createWorkItemAction({ ...fields, source: "today", assigneeId }));
        if (!result.ok) return;
        toast.success(`${projectKey}-${result.data.number} created and assigned to ${assignee?.name ?? "them"}`);
        resetForm();
        setOpen(false);
        return;
      }
      if (intent === "create-only") {
        // `source: "today"` assigns it to the actor, as the planning flow does, but plans nothing.
        const result = await run(() => createWorkItemAction({ ...fields, source: "today" }));
        if (!result.ok) return;
        resetForm();
        if (planSubmitted) {
          toast.success("Work item created");
          setCreated({ id: result.data.id, number: result.data.number });
        } else {
          toast.success(`${projectKey}-${result.data.number} created. Add it from Your open items when you plan it.`);
          setOpen(false);
        }
        return;
      }

      const result = await run(() => createAndPlanWorkItemAction(fields), { success: "Work item created and added to today's plan" });
      if (!result.ok) return;
      resetForm();
      setOpen(false);
    } finally {
      setPending(null);
    }
  }

  async function addToPlan() {
    if (!created) return;
    const key = `${projectKey}-${created.number}`;
    const result = await add.run(() => addEntryAction({ projectId, workItemId: created.id }), {
      success: `${key} added to your plan and submitted`,
    });
    if (!result.ok) return;
    setCreated(null);
    setOpen(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Never close mid-submit: the result would land on a closed dialog.
        if (submitting || add.submitting) return;
        if (next) {
          clearError();
          add.clearError();
        } else {
          setCreated(null);
        }
        setOpen(next);
      }}
    >
      <DialogTrigger render={<Button type="button" variant="outline" size="sm" />}>+ New work item</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {created ? (
          <div className="grid gap-4">
            <DialogHeader>
              <DialogTitle>
                {projectKey}-{created.number} created
              </DialogTitle>
              <DialogDescription>
                Your plan for today is already submitted. Add this item to it and submit, so your lead sees it, or leave it
                for now: only you can see it until it is in a submitted plan.
              </DialogDescription>
            </DialogHeader>
            {add.error && (
              <p role="alert" className="text-sm text-destructive">
                {add.error}
              </p>
            )}
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" disabled={add.submitting} />}>Not now</DialogClose>
              <Button type="button" loading={add.submitting} onClick={addToPlan}>
                Add to plan &amp; submit
              </Button>
            </DialogFooter>
          </div>
        ) : (
        <form ref={formRef} onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>New work item</DialogTitle>
            <DialogDescription>
              {forSomeoneElse
                ? `It goes to ${assignee?.name ?? "them"}, who is asked on their Today whether to plan it. Everyone in the project can see it.`
                : planSubmitted
                  ? "It is assigned to you. Your plan is already submitted, so you choose next whether to add it."
                  : "It is assigned to you. Only you can see it until it is in a submitted plan. Create only keeps it out of today's plan for now."}
            </DialogDescription>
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
            <Label htmlFor={`${id}-assignee`}>Assignee</Label>
            <NativeSelect id={`${id}-assignee`} className="w-full" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
              {/* The creator first, as "Me", then the rest of the project. */}
              <NativeSelectOption value={currentUserId}>Me</NativeSelectOption>
              {members
                .filter((m) => m.userId !== currentUserId)
                .map((m) => (
                  <NativeSelectOption key={m.userId} value={m.userId}>
                    {m.name}
                  </NativeSelectOption>
                ))}
            </NativeSelect>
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
              onChange={(names) => {
                setTagNames(names);
                setTagsError(null);
              }}
              disabled={submitting}
            />
            <FormError error={tagsError} />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" disabled={submitting} />}>Cancel</DialogClose>
            {forSomeoneElse ? (
              <Button type="submit" loading={submitting}>
                Create &amp; assign
              </Button>
            ) : planSubmitted ? (
              <Button type="submit" loading={submitting}>
                Create
              </Button>
            ) : (
              <>
                <Button
                  type="button"
                  variant="outline"
                  loading={pending === "create-only"}
                  disabled={submitting}
                  onClick={handleCreateOnly}
                >
                  Create only
                </Button>
                <Button type="submit" loading={pending === "plan"} disabled={submitting}>
                  Create &amp; add to plan
                </Button>
              </>
            )}
          </DialogFooter>
        </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
