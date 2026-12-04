import { BoardBlockerList } from "@/components/board/board-blocker-list";
import type { BoardBlocker } from "@/server/board/day";

/** Every open blocker in the project, whatever its date (screens.md's "Open blockers panel"); leads and workspace admins can Resolve here. */
export function OpenBlockersPanel({
  blockers,
  wsSlug,
  projectKey,
}: {
  blockers: BoardBlocker[];
  wsSlug: string;
  projectKey: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold">Open blockers</h2>
      <BoardBlockerList blockers={blockers} wsSlug={wsSlug} projectKey={projectKey} />
    </div>
  );
}
