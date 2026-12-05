"use client";

import { useSyncExternalStore } from "react";

/**
 * What is in flight across the page: saves (a `useAction` run from the moment it starts until the
 * page's refreshed data has rendered) and page loads after a link click. The app bar's progress line
 * reads it, so every change, including ones made from a select, a checkbox or a field that saves on
 * blur, shows that it is working.
 */
type Kind = "save" | "navigate";
const counts: Record<Kind, number> = { save: 0, navigate: 0 };
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

/** Marks one save (or page load) as started; call the returned function once, when it has finished. */
export function beginPending(kind: Kind = "save"): () => void {
  counts[kind] += 1;
  emit();
  let done = false;
  return () => {
    if (done) return;
    done = true;
    counts[kind] -= 1;
    emit();
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** What is in flight: "save" if any save is (it wins), else "navigate" for a page load, else null. */
export function usePending(): Kind | null {
  return useSyncExternalStore(
    subscribe,
    () => (counts.save > 0 ? "save" : counts.navigate > 0 ? "navigate" : null),
    () => null,
  );
}
