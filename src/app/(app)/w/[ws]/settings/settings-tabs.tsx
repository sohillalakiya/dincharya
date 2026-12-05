"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { tabsListVariants } from "@/components/ui/tabs";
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
 * The settings tab bar, styled like the shadcn tabs list. The tabs stay links (each tab is its own
 * URL), and the one for the current child segment is marked `aria-current="page"`. On a narrow screen
 * the bar scrolls sideways instead of wrapping.
 */
export function SettingsTabs({ slug }: { slug: string }) {
  const active = useSelectedLayoutSegment();

  return (
    <nav aria-label="Settings" className="-mx-1 overflow-x-auto px-1 pb-1">
      <div className={cn(tabsListVariants(), "h-9")}>
        {TABS.map((tab) => {
          const isActive = tab.segment === active;
          return (
            <Link
              key={tab.segment}
              href={`/w/${slug}/settings/${tab.segment}`}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex h-full items-center justify-center rounded-md border border-transparent px-3 text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                isActive
                  ? "bg-background text-foreground shadow-sm dark:border-input dark:bg-input/30"
                  : "text-foreground/60 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground",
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
