import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shown while a settings tab loads. It sits below the settings layout, so the workspace header and
 * the tabs stay in place and only the tab's register turns into a skeleton: a heading on its 2px
 * rule, then a few hairline-ruled lines, no boxes.
 */
export default function SettingsLoading() {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col">
      <div className="flex flex-col gap-2 border-b-2 border-rule-strong pb-2.5">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-4 w-64" />
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-6 border-b py-3.5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="ml-auto h-4 w-16" />
        </div>
      ))}
    </div>
  );
}
