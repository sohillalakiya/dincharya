"use client";

import { useId, useState } from "react";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAction } from "@/lib/use-action";
import { raiseBlockerAction } from "@/server/actions/blockers";

/**
 * "Raise blocker" (screens.md: "a small dialog with a description field"), shown both on a `/today`
 * entry (`item-picker.tsx`'s `EntryRow`) and on the work item detail page (`work-item-detail.tsx`) —
 * each passes the relevant `workItemId`, and `itemTitle` when the page doesn't already make the item
 * obvious. Rendered unconditionally regardless of the actor's role, same pattern as every other
 * control in this app's client components: `blocker.raise` is "any active project member", so a
 * denied actor (outside the project entirely) would already not be able to reach either page it's
 * shown on in practice; the server's `NOT_FOUND` still shows in the dialog if that ever changes.
 */
export function RaiseBlockerDialog({
  workItemId,
  itemTitle,
  triggerVariant = "outline",
}: {
  workItemId: string;
  itemTitle?: string;
  triggerVariant?: "outline" | "ghost";
}) {
  const id = useId();
  const { run, submitting, error, clearError } = useAction();
  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => raiseBlockerAction({ workItemId, description }), { success: "Blocker raised" });
    if (!result.ok) return;
    setDescription("");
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
      <DialogTrigger render={<Button type="button" variant={triggerVariant} size="sm" />}>Raise blocker</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Raise blocker</DialogTitle>
            <DialogDescription>
              {itemTitle ? <>On &ldquo;{itemTitle}&rdquo;. </> : null}
              The project leads are notified, and the item shows as blocked until the blocker is resolved.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-description`}>Description</Label>
            <Textarea
              id={`${id}-description`}
              required
              maxLength={1000}
              placeholder="What is blocking you, and who can unblock it?"
              className="min-h-24"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
              Raise
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
