"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ActiveProjectMember, ProjectTag } from "@/server/queries/work-items";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/**
 * Date, member and tag filters for the Day tab (screens.md's header controls), all driven by the
 * URL's search params (same no-client-state pattern as `WorkItemFilters`). `date` is the board's
 * already-resolved date (after the invalid/missing-date fallback), not the raw search param, so the
 * picker always shows a valid value.
 */
export function DayFilters({
  date,
  members,
  tags,
}: {
  date: string;
  members: ActiveProjectMember[];
  tags: ProjectTag[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  function toggleTag(tagId: string, checked: boolean) {
    const current = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));
    if (checked) current.add(tagId);
    else current.delete(tagId);
    setParam("tagIds", Array.from(current).join(","));
  }

  const selectedTagIds = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));

  return (
    <div className="flex flex-wrap items-end gap-4 text-sm">
      <label className="flex flex-col gap-1">
        Date
        <input type="date" value={date} onChange={(e) => setParam("date", e.target.value)} className={INPUT_CLASS} />
      </label>
      <label className="flex flex-col gap-1">
        Member
        <select
          value={searchParams.get("member") ?? ""}
          onChange={(e) => setParam("member", e.target.value)}
          className={INPUT_CLASS}
        >
          <option value="">All members</option>
          {members.map((m) => (
            <option key={m.userId} value={m.userId}>
              {m.name}
            </option>
          ))}
        </select>
      </label>
      {tags.length > 0 && (
        <fieldset className="flex flex-col gap-1">
          <legend className="text-sm">Tags</legend>
          <div className="flex flex-wrap gap-2.5">
            {tags.map((t) => (
              <label key={t.id} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={selectedTagIds.has(t.id)}
                  onChange={(e) => toggleTag(t.id, e.target.checked)}
                />
                {t.name}
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
