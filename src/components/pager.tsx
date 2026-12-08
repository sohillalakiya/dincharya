"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId, useTransition } from "react";
import { buttonVariants } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { PAGE_SIZE, PAGE_SIZES } from "@/lib/paging";
import { cn } from "@/lib/utils";

/**
 * Previous / Next and a rows-per-page picker under a paged list (user's call, 2026-12-08). The links keep
 * every other search param and change only `page`; the picker sets `size` and starts again at page 1.
 * Shown whenever the list has rows, even when they fit on one page, so the size picker is always there.
 */
export function Pager({
  page,
  pageCount,
  start,
  end,
  total,
  pageSize,
  label,
}: {
  page: number;
  pageCount: number;
  start: number;
  end: number;
  total: number;
  pageSize: number;
  /** The nav's accessible name, e.g. "Work item pages". */
  label: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const sizeId = useId();
  const [pending, startTransition] = useTransition();
  if (total === 0) return null;

  function hrefWith(change: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams.toString());
    change(params);
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }

  const hrefFor = (target: number) =>
    hrefWith((params) => (target <= 1 ? params.delete("page") : params.set("page", String(target))));

  function changeSize(value: string) {
    const href = hrefWith((params) => {
      params.delete("page");
      if (Number(value) === PAGE_SIZE) params.delete("size");
      else params.set("size", value);
    });
    startTransition(() => router.push(href));
  }

  const pagerButton = buttonVariants({ variant: "outline", size: "sm" });
  return (
    <nav aria-label={label} className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-muted-foreground tabular-nums">
          Showing {start + 1}–{end} of {total}
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor={sizeId} className="text-muted-foreground">
            Rows per page
          </label>
          <NativeSelect id={sizeId} size="sm" value={String(pageSize)} onChange={(e) => changeSize(e.target.value)} className="w-18">
            {PAGE_SIZES.map((n) => (
              <NativeSelectOption key={n} value={String(n)}>
                {n}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          {pending && <Spinner className="text-muted-foreground" />}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {page > 1 ? (
          <Link href={hrefFor(page - 1)} className={pagerButton}>
            <ChevronLeftIcon aria-hidden="true" />
            Previous
          </Link>
        ) : (
          <span aria-disabled="true" className={cn(pagerButton, "pointer-events-none opacity-50")}>
            <ChevronLeftIcon aria-hidden="true" />
            Previous
          </span>
        )}
        <span className="text-muted-foreground tabular-nums">
          Page {page} of {pageCount}
        </span>
        {page < pageCount ? (
          <Link href={hrefFor(page + 1)} className={pagerButton}>
            Next
            <ChevronRightIcon aria-hidden="true" />
          </Link>
        ) : (
          <span aria-disabled="true" className={cn(pagerButton, "pointer-events-none opacity-50")}>
            Next
            <ChevronRightIcon aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}
