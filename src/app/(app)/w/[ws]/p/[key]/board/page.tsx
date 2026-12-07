import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { BoardHeader } from "@/components/board/board-header";
import { BoardDateline } from "@/components/board/board-dateline";
import { BoardFilters } from "@/components/board/board-filters";
import { MemberRow } from "@/components/board/member-row";
import { attentionFirst } from "@/components/board/member-states";
import { OpenBlockersPanel } from "@/components/board/open-blockers-panel";
import { OverEstimatePanel } from "@/components/board/over-estimate-panel";
import { TeamRoster } from "@/components/board/team-roster";
import { PageContainer } from "@/components/page-header";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { formatDay } from "@/lib/format";
import { getBoardDay } from "@/server/board/day";
import { canSeeWholeBoard } from "@/server/board/states";
import { getBoardSummary, type SummaryRow } from "@/server/board/summary";
import { db } from "@/server/db";
import { workspaces } from "@/server/db/schema";
import { getProjectByKey } from "@/server/queries/projects";
import { listActiveProjectMembers, listProjectTags } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { resolvableBlockerIds } from "@/server/work-item-permissions";
import type { WsClock } from "@/server/time";
import { BoardSummary } from "./summary";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

function toArray(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  if (Array.isArray(value)) return value;
  return value.split(",").filter(Boolean);
}

/**
 * The project board (sprint 7): `?tab=` picks Day (default) or Summary, both on this one route.
 * The Summary tab's header and table live in the sibling `board/summary.tsx` (Task 7.5); only one
 * of `getBoardDay`/`getBoardSummary` is fetched per request, depending on `tab`.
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

  const now = new Date();

  let project: Awaited<ReturnType<typeof getProjectByKey>>;
  let board: Awaited<ReturnType<typeof getBoardDay>> | undefined;
  let members: Awaited<ReturnType<typeof listActiveProjectMembers>> = [];
  let tags: Awaited<ReturnType<typeof listProjectTags>> = [];
  let summaryRows: SummaryRow[] = [];
  let wsClock: WsClock | undefined;
  try {
    project = await getProjectByKey(db, actor, ws, key);
    if (tab === "day") {
      [board, members, tags] = await Promise.all([
        getBoardDay(db, actor, { wsSlug: ws, key, date, memberId, tagIds, now }),
        listActiveProjectMembers(db, actor, project.id),
        listProjectTags(db, actor, project.id),
      ]);
    } else {
      const [wsRow, rows, memberList, tagList] = await Promise.all([
        db
          .select({
            timezone: workspaces.timezone,
            workingDays: workspaces.workingDays,
            planDueTime: workspaces.planDueTime,
            eodDueTime: workspaces.eodDueTime,
          })
          .from(workspaces)
          .where(eq(workspaces.id, project.workspaceId))
          .then(([row]) => row),
        getBoardSummary(db, actor, { wsSlug: ws, key, now, memberId, tagIds }),
        listActiveProjectMembers(db, actor, project.id),
        listProjectTags(db, actor, project.id),
      ]);
      wsClock = wsRow;
      summaryRows = rows;
      members = memberList;
      tags = tagList;
    }
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  // Leads of this project, WS admins and the Super Admin see every member's row on both tabs, the
  // member filter, and Record/Remove leave on each member row (leave-and-holidays screens.md). A
  // plain member's board holds only their own things, so it has no member filter.
  const canManageLeave = canSeeWholeBoard(actor, project);
  const selectedTags = tags.filter((t) => tagIds.includes(t.id));

  // Open blockers appear both under their raiser and in the project panel; work out Resolve once for all.
  const resolvableIds = board
    ? resolvableBlockerIds(actor, project, [...board.openBlockers, ...board.members.flatMap((m) => m.openBlockers)])
    : [];

  // Members needing a lead's attention lead both the roster and the sheets below it.
  const ordered = board ? attentionFirst(board.members) : [];

  const description =
    tab === "summary" ? "How each member kept up over the last 30 days." : board ? `Plans, EODs and blockers for ${formatDay(board.date)}` : undefined;

  return (
    <PageContainer>
      <BoardHeader project={project} description={description} />

      {tab === "summary" ? (
        wsClock && (
          <>
            <BoardFilters members={members} tags={tags} showMember={canManageLeave} />
            <BoardSummary
              rows={summaryRows}
              ws={wsClock}
              now={now}
              wsSlug={ws}
              projectKey={key}
              tagIds={selectedTags.map((t) => t.id)}
              tagNames={selectedTags.map((t) => t.name)}
              filtered={!!memberId || selectedTags.length > 0}
            />
          </>
        )
      ) : !board ? (
        <p className="text-sm text-muted-foreground">Nothing to show.</p>
      ) : (
        <>
          <BoardFilters date={board.date} members={members} tags={tags} showMember={canManageLeave} />
          <BoardDateline date={board.date} calendar={board.calendar} counts={board.counts} />

          {/* The day sheet: the roster to read at a glance, then each member's full sheet, then the
              project-wide panels. Sections are separated by space and rules, not boxes. */}
          <div className="flex flex-col gap-12 pt-2">
            <section aria-labelledby="board-members" className="flex flex-col">
              <h2 id="board-members" className="border-b-2 border-rule-strong pb-2.5 text-lg leading-tight font-bold">
                Team
              </h2>
              {board.members.length === 0 ? (
                <Empty className="rounded-none border-b">
                  <EmptyHeader>
                    <EmptyTitle className="font-normal text-muted-foreground">No members to show for this date.</EmptyTitle>
                  </EmptyHeader>
                </Empty>
              ) : (
                <>
                  <TeamRoster members={ordered} wsSlug={ws} projectKey={key} />
                  <div className="flex flex-col gap-10 pt-8">
                    {ordered.map((member) => (
                      <MemberRow
                        key={member.userId}
                        member={member}
                        wsSlug={ws}
                        projectKey={key}
                        date={board.date}
                        canManageLeave={canManageLeave}
                        timezone={project.workspaceTimezone}
                        resolvableIds={resolvableIds}
                      />
                    ))}
                  </div>
                </>
              )}
            </section>

            <div className="grid gap-10 lg:grid-cols-2">
              <OverEstimatePanel items={board.overEstimate} wsSlug={ws} projectKey={key} />
              <OpenBlockersPanel blockers={board.openBlockers} wsSlug={ws} projectKey={key} timezone={project.workspaceTimezone} resolvableIds={resolvableIds} />
            </div>
          </div>
        </>
      )}
    </PageContainer>
  );
}
