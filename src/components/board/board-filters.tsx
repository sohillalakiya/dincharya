"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { cn } from "@/lib/utils";
import type { ActiveProjectMember, ProjectTag } from "@/server/queries/work-items";

/**
 * The board's filters, driven by the URL's search params (same no-client-state pattern as
 * `WorkItemFilters`), so both tabs share `member` and `tagIds` and keep them when switching tabs.
 * The Day tab passes `date`: the board's already-resolved date (after the invalid/missing-date
 * fallback), not the raw search param, so the picker always shows a valid value. The Summary tab
 * covers a fixed range and passes no date, and shows the member filter only to someone who sees
 * more than their own row (`showMember`).
 */
export function BoardFilters({
  date,
  members,
  tags,
  showMember = true,
}: {
  date?: string;
  members: ActiveProjectMember[];
  tags: ProjectTag[];
  showMember?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const id = useId();

  // The date field keeps what the user types locally and loads the board only once the year is
  // plausible: typing a year digit by digit passes through 0002, 0020, 0202 first, and loading the
  // board for each was slow and confusing. Reset from the prop when the board's date changes.
  const [dateValue, setDateValue] = useState(date ?? "");
  const [shownDate, setShownDate] = useState(date);
  if (date !== shownDate) {
    setShownDate(date);
    setDateValue(date ?? "");
  }

  function changeDate(value: string) {
    setDateValue(value);
    // Empty (the field was cleared) goes back to today, as before.
    const year = Number(value.split("-")[0]);
    if (value === "" || (year >= 2000 && year <= 2100)) setParam("date", value);
  }

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    // Stay where the user is: the filters sit above the cards they are reading.
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function toggleTag(tagId: string, checked: boolean) {
    const current = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));
    if (checked) current.add(tagId);
    else current.delete(tagId);
    setParam("tagIds", Array.from(current).join(","));
  }

  const selectedTagIds = new Set((searchParams.get("tagIds") ?? "").split(",").filter(Boolean));

  return (
    <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
      {date !== undefined && (
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-date`}>Date</Label>
          <Input id={`${id}-date`} type="date" value={dateValue} onChange={(e) => changeDate(e.target.value)} className="w-40" />
        </div>
      )}
      {showMember && (
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-member`}>Member</Label>
        <NativeSelect
          id={`${id}-member`}
          value={searchParams.get("member") ?? ""}
          onChange={(e) => setParam("member", e.target.value)}
          className="w-48"
        >
          <NativeSelectOption value="">All members</NativeSelectOption>
          {members.map((m) => (
            <NativeSelectOption key={m.userId} value={m.userId}>
              {m.name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      )}
      {tags.length > 0 && (
        // A fieldset's legend can't sit in a grid, so the legend is visually hidden and a matching
        // label-styled heading sits above the chips, aligned with the other fields' labels.
        <fieldset className="m-0 grid min-w-0 gap-1.5 border-0 p-0">
          <legend className="sr-only">Tags</legend>
          <span aria-hidden="true" className="text-sm leading-none font-medium">
            Tags
          </span>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((t) => {
              const checked = selectedTagIds.has(t.id);
              return (
                <label
                  key={t.id}
                  className={cn(
                    "flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-sm whitespace-nowrap transition-colors hover:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                    checked ? "border-primary/40 bg-primary/5" : "border-input",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => toggleTag(t.id, e.target.checked)}
                    className="size-4 accent-primary"
                  />
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: t.color }} />
                  {t.name}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
    </div>
  );
}
