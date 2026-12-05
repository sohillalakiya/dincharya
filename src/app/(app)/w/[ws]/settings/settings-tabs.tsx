"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { cn } from "@/lib/utils";

// One entry per settings tab, in display order. Add new tabs here.
const TABS: Array<{ segment: string; label: string }> = [
  { segment: "users", label: "Users" },
  { segment: "projects", label: "Projects" },
  { segment: "schedule", label: "Schedule" },
  { segment: "tags", label: "Tags" },
  { segment: "holidays", label: "Holidays" },
];

/**
 * The settings tabs, printed like the Board's Day / Summary tabs (DESIGN.md, "Printed Tabs"): plain
 * text links on a hairline, the current one in ink on a 2px indigo underline, never a pill or a box.
 * The tabs stay links (each tab is its own URL), and the one for the current child segment is marked
 * `aria-current="page"`. On a narrow screen the row scrolls sideways instead of wrapping.
 */
export function SettingsTabs({ slug }: { slug: string }) {
  const active = useSelectedLayoutSegment();

  return (
    <nav
      aria-label="Settings"
      // The hairline is an inset shadow, so the active tab's 2px underline can sit on top of it inside
      // the scrolling row (a border would be clipped by the overflow).
      className="overflow-x-auto shadow-[inset_0_-1px_0_var(--border)]"
    >
      <div className="flex h-10 w-max items-stretch gap-4 text-muted-foreground sm:gap-6">
        {TABS.map((tab) => {
          const isActive = tab.segment === active;
          return (
            <Link
              key={tab.segment}
              href={`/w/${slug}/settings/${tab.segment}`}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center border-b-2 text-sm font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
                isActive ? "border-indigo-ink text-foreground" : "border-transparent hover:text-foreground",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
