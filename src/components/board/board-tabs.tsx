"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const TABS: Array<{ value: string; label: string }> = [
  { value: "day", label: "Day" },
  { value: "summary", label: "Summary" },
];

/**
 * Day/Summary tab bar for the project board. Unlike `SettingsTabs`, both tabs live on the same
 * route (`/board`), so the active tab is keyed off `?tab=` rather than a path segment.
 */
export function BoardTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get("tab") === "summary" ? "summary" : "day";

  return (
    <nav aria-label="Board" className="flex gap-1 border-b px-6 pt-4">
      {TABS.map((tab) => {
        const isActive = tab.value === active;
        const href = tab.value === "summary" ? `${pathname}?tab=summary` : pathname;
        return (
          <Link
            key={tab.value}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`-mb-px border-b-2 px-3 py-1.5 text-sm ${
              isActive ? "border-foreground font-medium" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
