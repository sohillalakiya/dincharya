"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { errorMessage } from "@/lib/action-errors";
import { beginPending } from "@/lib/pending";
import type { ActionResult } from "@/server/result";

type RunOptions = {
  /** Toast shown when the action succeeds, for example "Workspace created". Omit for no toast. */
  success?: string;
  /** Refresh the page's server data after a success (default true). */
  refresh?: boolean;
  /** A read, such as a search: it doesn't count as a save, so the app bar shows no progress line. */
  read?: boolean;
};

/**
 * The one way client components run a server action: tracks `submitting`, keeps the last error for an
 * inline `role="alert"` message, shows a toast for the outcome and refreshes server data on success.
 * Every failure gets an error toast; a success gets one only when `success` is given.
 *
 * `submitting` stays true until the refreshed data has rendered, not just until the action returns, so
 * a button's spinner never stops while the page still shows the old state. Every run also counts
 * toward the app bar's progress line (`usePending`).
 */
export function useAction() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [reading, setReading] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const busy = submitting || refreshing;
  const saving = (submitting && !reading) || refreshing;

  useEffect(() => {
    if (!saving) return;
    return beginPending();
  }, [saving]);

  async function run<T>(action: () => Promise<ActionResult<T>>, options: RunOptions = {}): Promise<ActionResult<T>> {
    setSubmitting(true);
    setReading(options.read === true);
    setError(null);
    let result: ActionResult<T>;
    try {
      result = await action();
    } finally {
      // No catch: an action that redirects (change password) throws Next's redirect signal, which must
      // propagate for the redirect to happen.
      setSubmitting(false);
    }
    if (result.ok) {
      if (options.success) toast.success(options.success);
      if (options.refresh !== false) startRefresh(() => router.refresh());
    } else {
      const message = errorMessage(result);
      setError(message);
      toast.error(message);
    }
    return result;
  }

  return { run, submitting: busy, error, clearError: () => setError(null) };
}
