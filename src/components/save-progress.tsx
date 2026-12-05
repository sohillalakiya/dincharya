"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { beginPending, usePending } from "@/lib/pending";

/** Longest a page load keeps the line running, in case a navigation is cancelled and never lands. */
const NAVIGATION_TIMEOUT_MS = 10_000;

/**
 * Runs the progress line from a click on a link to another page in the app until that page is shown,
 * so the click answers at once even while the next page is still loading.
 */
function useNavigationProgress() {
  const pathname = usePathname();

  useEffect(() => {
    let done: (() => void) | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      clearTimeout(timer);
      done?.();
      done = null;
    };

    function onClick(event: MouseEvent) {
      // Caught on the way down (capture), before Next's <Link> cancels the browser's own navigation to
      // make its client one, so `defaultPrevented` would say nothing useful here.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      // Same page (or only its query or hash): nothing for the line to wait for.
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      finish();
      done = beginPending("navigate");
      timer = setTimeout(finish, NAVIGATION_TIMEOUT_MS);
    }

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      // The path changed (or the bar left the page): the navigation has landed.
      finish();
    };
  }, [pathname]);
}

/**
 * A thin saffron line along the bottom of the app bar while a change is saving (see `usePending`) or
 * the next page is loading after a click. It covers changes that have no button of their own to spin:
 * a select, a checkbox, a note saved when its field loses focus. Screen readers hear "Saving…" for a
 * save; with reduced motion the line holds still.
 */
export function SaveProgress() {
  useNavigationProgress();
  const pending = usePending();
  return (
    <>
      <span role="status" className="sr-only">
        {pending === "save" ? "Saving…" : ""}
      </span>
      {pending && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
          <div className="h-full w-1/4 animate-[save-progress_1.1s_ease-in-out_infinite] bg-saffron motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-70" />
        </div>
      )}
    </>
  );
}
