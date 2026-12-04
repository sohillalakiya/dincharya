import { notFound } from "next/navigation";
import { BoardHeader } from "@/components/board/board-header";
import { BoardSummaryCounts } from "@/components/board/board-summary-counts";
import { BoardTabs } from "@/components/board/board-tabs";
import { DayFilters } from "@/components/board/day-filters";
import { MemberRow } from "@/components/board/member-row";
import { OpenBlockersPanel } from "@/components/board/open-blockers-panel";
import { OverEstimatePanel } from "@/components/board/over-estimate-panel";
import { getBoardDay } from "@/server/board/day";
import { db } from "@/server/db";
import { getProjectByKey } from "@/server/queries/projects";
import { listActiveProjectMembers, listProjectTags } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

function toArray(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  if (Array.isArray(value)) return value;
  return value.split(",").filter(Boolean);
}

/**
 * The project board (sprint 7): `?tab=` picks Day (default) or Summary, both on this one route.
 * Task 7.5 builds the Summary tab in a sibling `board/summary.tsx` and replaces the placeholder
 * branch below.
 */
export default async function BoardPage({
  params,
  searchParams,
}: {
  params: Promise<{ ws: string; key: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { ws, key } = await params;
  const sp = await searchParams;
  const actor = await requireActor();

  const tab = sp.tab === "summary" ? "summary" : "day";
  const date = typeof sp.date === "string" ? sp.date : undefined;
  const memberId = typeof sp.member === "string" && sp.member.length > 0 ? sp.member : undefined;
  const tagIds = toArray(sp.tagIds);

  let project: Awaited<ReturnType<typeof getProjectByKey>>;
  let board: Awaited<ReturnType<typeof getBoardDay>> | undefined;
  let members: Awaited<ReturnType<typeof listActiveProjectMembers>> = [];
  let tags: Awaited<ReturnType<typeof listProjectTags>> = [];
  try {
    project = await getProjectByKey(db, actor, ws, key);
    if (tab === "day") {
      [board, members, tags] = await Promise.all([
        getBoardDay(db, actor, { wsSlug: ws, key, date, memberId, tagIds, now: new Date() }),
        listActiveProjectMembers(db, actor, project.id),
        listProjectTags(db, actor, project.id),
      ]);
    }
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 p-6 pb-0">
        <BoardHeader project={project} />
        <BoardTabs />
      </div>

      <div className="flex flex-col gap-6 p-6 pt-0">
        {tab === "summary" || !board ? (
          <p className="text-sm text-muted-foreground">Summary coming soon.</p>
        ) : (
          <>
            <DayFilters date={board.date} members={members} tags={tags} />
            <BoardSummaryCounts counts={board.counts} />

            <div className="flex flex-col gap-4">
              {board.members.length === 0 ? (
                <p className="text-sm text-muted-foreground">No members to show for this date.</p>
              ) : (
                board.members.map((member) => <MemberRow key={member.userId} member={member} wsSlug={ws} projectKey={key} />)
              )}
            </div>

            <OverEstimatePanel items={board.overEstimate} wsSlug={ws} projectKey={key} />
            <OpenBlockersPanel blockers={board.openBlockers} wsSlug={ws} projectKey={key} />
          </>
        )}
      </div>
    </div>
  );
}
