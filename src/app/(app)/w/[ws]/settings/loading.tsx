import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shown while a settings tab loads. It sits below the settings layout, so the workspace header and
 * the tab bar stay in place and only the tab's content turns into a skeleton.
 */
export default function SettingsLoading() {
  return (
    <div role="status" aria-label="Loading" className="space-y-6">
      <Skeleton className="h-64 w-full rounded-xl" />
      <Skeleton className="h-40 w-full rounded-xl" />
    </div>
  );
}
