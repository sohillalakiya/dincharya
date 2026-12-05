import { Skeleton } from "@/components/ui/skeleton";

/**
 * Loading shapes in the Calendar Leaf register style: no boxes or cards, only the lines the page will
 * print. `PageHeadingSkeleton` is a page title with its note; `RegisterSkeleton` a section title on
 * its 2px ink rule, then hairline-ruled rows.
 */
export function PageHeadingSkeleton({ code = false }: { code?: boolean }) {
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-end gap-3">
        {code && <Skeleton className="h-10 w-24" />}
        <Skeleton className="h-8 w-64 max-w-full" />
      </div>
      <Skeleton className="h-4 w-80 max-w-full" />
    </div>
  );
}

export function RegisterSkeleton({ rows = 5, columns = 3 }: { rows?: number; columns?: number }) {
  return (
    <div className="flex flex-col">
      <div className="border-b-2 border-rule-strong pb-2.5">
        <Skeleton className="h-5 w-32" />
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-6 border-b py-3.5">
          <Skeleton className="h-4 w-16 shrink-0" />
          <Skeleton className="h-4 w-full max-w-sm" />
          {Array.from({ length: Math.max(0, columns - 2) }, (_, c) => (
            <Skeleton key={c} className="ml-auto hidden h-4 w-20 shrink-0 sm:block" />
          ))}
        </div>
      ))}
    </div>
  );
}
