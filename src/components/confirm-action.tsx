"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

/**
 * A button that asks before it acts: the trigger opens a dialog, and `onConfirm` runs only from the
 * dialog's confirm button. Use it for every destructive or hard-to-undo action (deactivate, remove,
 * delete, cancel). The dialog stays open, with a spinner, until `onConfirm` settles.
 *
 * Pass `open` and `onOpenChange` to control it from elsewhere (e.g. a row menu item): then it renders
 * only the dialog, with no trigger button of its own.
 */
export function ConfirmAction({
  label,
  ariaLabel,
  title,
  description,
  confirmLabel = label,
  onConfirm,
  variant = "destructive",
  size = "sm",
  disabled,
  className,
  open: controlledOpen,
  onOpenChange,
}: {
  /** The trigger button's text, and its accessible name unless `ariaLabel` is given. Not needed when controlled. */
  label?: string;
  /** A fuller accessible name for the trigger when several rows share the same `label`, e.g. "Delete frontend". */
  ariaLabel?: string;
  title: string;
  description: React.ReactNode;
  /** The confirm button's text; defaults to `label`. */
  confirmLabel?: string;
  onConfirm: () => Promise<unknown> | unknown;
  variant?: "destructive" | "outline" | "default";
  size?: "default" | "sm" | "xs";
  disabled?: boolean;
  className?: string;
  /** Controlled mode: whether the dialog is open. Omit for the built-in trigger button. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [ownOpen, setOwnOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const controlled = controlledOpen !== undefined;
  const open = controlled ? controlledOpen : ownOpen;
  const setOpen = (next: boolean) => (controlled ? onOpenChange?.(next) : setOwnOpen(next));

  async function confirm() {
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
      setOpen(false);
    }
  }

  return (
    <>
      {!controlled && (
      <Button
        type="button"
        variant={variant}
        size={size}
        disabled={disabled}
        className={className}
        aria-label={ariaLabel}
        onClick={() => setOpen(true)}
      >
        {label}
      </Button>
      )}
      <AlertDialog open={open} onOpenChange={(next) => !busy && setOpen(next)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={busy}>Cancel</AlertDialogCancel>
            <Button type="button" variant={variant === "default" ? "default" : "destructive"} loading={busy} onClick={confirm}>
              {confirmLabel}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
