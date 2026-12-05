import { notFound } from "next/navigation";
import { WorkItemDetailView } from "@/components/work-items/work-item-detail";
import { db } from "@/server/db";
import { getProjectByKey } from "@/server/queries/projects";
import { getWorkItemDetail, listActiveProjectMembers } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { type WorkItemPermissions, workItemPermissions } from "@/server/work-item-permissions";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function WorkItemDetailPage({
  params,
}: {
  params: Promise<{ ws: string; key: string; number: string }>;
}) {
  const { ws, key, number } = await params;
  const actor = await requireActor();
  const parsedNumber = Number(number);

  let item: Awaited<ReturnType<typeof getWorkItemDetail>>;
  let members: Awaited<ReturnType<typeof listActiveProjectMembers>>;
  let timezone: string;
  let permissions: WorkItemPermissions;
  try {
    if (!Number.isInteger(parsedNumber)) throw new AppError("NOT_FOUND", "Not found");
    const project = await getProjectByKey(db, actor, ws, key);
    timezone = project.workspaceTimezone;
    [item, members] = await Promise.all([
      getWorkItemDetail(db, actor, ws, key, parsedNumber, new Date()),
      listActiveProjectMembers(db, actor, project.id),
    ]);
    permissions = workItemPermissions(actor, project, item);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return <WorkItemDetailView item={item} members={members} wsSlug={ws} projectKey={key} timezone={timezone} permissions={permissions} />;
}
