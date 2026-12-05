"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const TABS: Array<{ value: string; label: string }> = [
  { value: "day", label: "Day" },
  { value: "summary", label: "Summary" },
];

/**
 * Day/Summary tab bar for the project board. Unlike `SettingsTabs`, both tabs live on the same
 * route (`/board`), so the active tab is keyed off `?tab=` rather than a path segment. They stay
 * links (not Base UI tabs) so each tab has its own URL; the other params (date, member, tags) carry
 * over, so going to Summary and back keeps the Day tab's filters.
 */
export function BoardTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get("tab") === "summary" ? "summary" : "day";

  function hrefFor(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "summary") params.set("tab", "summary");
    else params.delete("tab");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }

  return (
    <nav aria-label="Board" className="inline-flex h-9 w-fit items-stretch gap-6 text-muted-foreground">
      {TABS.map((tab) => {
        const isActive = tab.value === active;
        return (
          <Link
            key={tab.value}
            href={hrefFor(tab.value)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex items-center border-b-2 text-sm font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              isActive ? "border-indigo-ink text-foreground" : "border-transparent hover:text-foreground",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
