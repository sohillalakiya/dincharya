import { notFound } from "next/navigation";
import { PageContainer, PageHeader } from "@/components/page-header";
import { Pager } from "@/components/pager";
import {
  CreateWorkItemForm,
  WorkItemFilters,
  WorkItemsTable,
  WorkItemsTally,
  WorkItemsTitle,
} from "@/components/work-items/work-items-list";
import { pageWindow, parseDateRange, parsePageSize } from "@/lib/paging";
import { canSeeWholeBoard } from "@/server/board/states";
import { db } from "@/server/db";
import { workItemPriorityEnum, workItemStatusEnum, workItemTypeEnum } from "@/server/db/schema";
import { getProjectByKey } from "@/server/queries/projects";
import {
  listActiveProjectMembers,
  listProjectTags,
  listWorkItems,
  type WorkItemListFilters,
} from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

function toArray(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  if (Array.isArray(value)) return value;
  return value.split(",").filter(Boolean);
}

/** Only recognized enum members survive; everything else (including a bare empty string) is dropped. */
function parseFilters(searchParams: Record<string, string | string[] | undefined>): WorkItemListFilters {
  const typeValues: readonly string[] = workItemTypeEnum.enumValues;
  const statusValues: readonly string[] = workItemStatusEnum.enumValues;
  const priorityValues: readonly string[] = workItemPriorityEnum.enumValues;

  const types = toArray(searchParams.type).filter((v) => typeValues.includes(v)) as WorkItemListFilters["types"];
  const statuses = toArray(searchParams.status).filter((v) => statusValues.includes(v)) as WorkItemListFilters["statuses"];
  const priorities = toArray(searchParams.priority).filter((v) =>
    priorityValues.includes(v),
  ) as WorkItemListFilters["priorities"];
  const tagIds = toArray(searchParams.tagIds);
  const assigneeId =
    typeof searchParams.assigneeId === "string" && searchParams.assigneeId.length > 0 ? searchParams.assigneeId : undefined;
  const created = parseDateRange(searchParams.createdFrom, searchParams.createdTo);

  return {
    ...(types && types.length > 0 ? { types } : {}),
    ...(statuses && statuses.length > 0 ? { statuses } : {}),
    ...(priorities && priorities.length > 0 ? { priorities } : {}),
    ...(tagIds.length > 0 ? { tagIds } : {}),
    ...(assigneeId ? { assigneeId } : {}),
    ...(created.from ? { createdFrom: created.from } : {}),
    ...(created.to ? { createdTo: created.to } : {}),
    overEstimateOnly: searchParams.overEstimateOnly === "1",
  };
}

export default async function WorkItemsPage({
  params,
  searchParams,
}: {
  params: Promise<{ ws: string; key: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { ws, key } = await params;
  const sp = await searchParams;
  const actor = await requireActor();

  let project: Awaited<ReturnType<typeof getProjectByKey>>;
  let rows: Awaited<ReturnType<typeof listWorkItems>>;
  let members: Awaited<ReturnType<typeof listActiveProjectMembers>>;
  let tags: Awaited<ReturnType<typeof listProjectTags>>;
  try {
    project = await getProjectByKey(db, actor, ws, key);
    const filters = parseFilters(sp);
    [rows, members, tags] = await Promise.all([
      listWorkItems(db, actor, project.id, filters),
      listActiveProjectMembers(db, actor, project.id),
      listProjectTags(db, actor, project.id),
    ]);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  // Same keys `parseFilters` reads: any of them in the URL means the list is narrowed, which words the empty state.
  const filtered = ["type", "status", "priority", "tagIds", "assigneeId", "overEstimateOnly", "createdFrom", "createdTo"].some(
    (k) => sp[k] !== undefined,
  );
  // 10, 25 or 50 a page, 10 by default (user's call, 2026-12-08). The query returns every match (tag and
  // over-estimate filters run after it, in JS), so the page slices here and the tally still counts all of them.
  const pageSize = parsePageSize(sp.size);
  const paging = pageWindow(rows.length, sp.page, pageSize);
  const pageRows = rows.slice(paging.start, paging.end);

  return (
    <PageContainer>
      <PageHeader
        title={<WorkItemsTitle project={project} />}
        description={`Tasks, bugs and features in ${project.name}. Open and in-progress items show unless you pick a status.`}
        actions={<CreateWorkItemForm projectId={project.id} workspaceId={project.workspaceId} members={members} />}
      />

      <WorkItemFilters members={members} tags={tags} assigneeScope={canSeeWholeBoard(actor, project) ? "all" : "self"} />

      {/* The tally and the register read as one block: the tally's hairline above, the register's 2px ink rule below. */}
      <div>
        {rows.length > 0 && <WorkItemsTally items={rows} />}
        <WorkItemsTable items={pageRows} wsSlug={ws} workspaceId={project.workspaceId} projectKey={key} filtered={filtered} />
      </div>
      <Pager
        label="Work item pages"
        page={paging.page}
        pageCount={paging.pageCount}
        start={paging.start}
        end={paging.end}
        total={rows.length}
        pageSize={pageSize}
      />
    </PageContainer>
  );
}
