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
    <nav aria-label="Board" className="inline-flex h-9 w-fit items-center rounded-lg bg-muted p-[3px] text-muted-foreground">
      {TABS.map((tab) => {
        const isActive = tab.value === active;
        return (
          <Link
            key={tab.value}
            href={hrefFor(tab.value)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex h-full items-center rounded-md px-4 text-sm font-medium transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              isActive ? "bg-background text-foreground shadow-sm" : "hover:text-foreground",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
