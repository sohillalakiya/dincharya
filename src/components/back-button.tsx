"use client";

import { ArrowLeftIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

// Pages seen in this tab since the app last loaded. Client navigations keep the module alive; a full
// page load (a fresh tab, a pasted link, logging in) starts it again, so the count says whether "the
// page before" is one of ours.
let visits = 0;
let lastPath: string | null = null;

/** Counts in-app page changes. Mounted once, in the app bar. */
export function useVisitCounter() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname === lastPath) return;
    lastPath = pathname;
    visits += 1;
  }, [pathname]);
}

/**
 * "Back": the page you came from in this app, or, when there is none (you opened this page directly),
 * `fallback`, the page above this one.
 */
export function BackButton({ fallback, className }: { fallback: string; className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => (visits > 1 ? router.back() : router.push(fallback))}
      className={cn(
        "-ml-1.5 inline-flex w-fit items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <ArrowLeftIcon aria-hidden="true" className="size-4" />
      Back
    </button>
  );
}
