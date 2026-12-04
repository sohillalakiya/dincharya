"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

// One entry per settings tab, in display order. Add new tabs here.
const TABS: Array<{ segment: string; label: string }> = [
  { segment: "users", label: "Users" },
  { segment: "projects", label: "Projects" },
  { segment: "schedule", label: "Schedule" },
  { segment: "tags", label: "Tags" },
  { segment: "holidays", label: "Holidays" },
];

/** The settings tab bar; the tab for the current child segment is marked `aria-current="page"`. */
export function SettingsTabs({ slug }: { slug: string }) {
  const active = useSelectedLayoutSegment();

  return (
    <nav aria-label="Settings" className="flex gap-1 border-b px-6 pt-4">
      {TABS.map((tab) => {
        const isActive = tab.segment === active;
        return (
          <Link
            key={tab.segment}
            href={`/w/${slug}/settings/${tab.segment}`}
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
