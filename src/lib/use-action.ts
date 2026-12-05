"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { errorMessage } from "@/lib/action-errors";
import type { ActionResult } from "@/server/result";

type RunOptions = {
  /** Toast shown when the action succeeds, for example "Workspace created". Omit for no toast. */
  success?: string;
  /** Refresh the page's server data after a success (default true). */
  refresh?: boolean;
};

/**
 * The one way client components run a server action: tracks `submitting`, keeps the last error for an
 * inline `role="alert"` message, shows a toast for the outcome and refreshes server data on success.
 * Every failure gets an error toast; a success gets one only when `success` is given.
 */
export function useAction() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run<T>(action: () => Promise<ActionResult<T>>, options: RunOptions = {}): Promise<ActionResult<T>> {
    setSubmitting(true);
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
      if (options.refresh !== false) router.refresh();
    } else {
      const message = errorMessage(result);
      setError(message);
      toast.error(message);
    }
    return result;
  }

  return { run, submitting, error, clearError: () => setError(null) };
}
