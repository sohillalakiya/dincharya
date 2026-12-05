import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { ProjectNav } from "@/components/project-nav";
import { db } from "@/server/db";
import { workspaces } from "@/server/db/schema";
import { getProjectByKey } from "@/server/queries/projects";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this subtree can't be prerendered.
export const instant = false;

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ ws: string; key: string }>;
}) {
  const { ws, key } = await params;
  const actor = await requireActor();

  let project: Awaited<ReturnType<typeof getProjectByKey>>;
  try {
    project = await getProjectByKey(db, actor, ws, key);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  // Read by id rather than through getWorkspaceBySlug: `project.view` above already allows this
  // actor here, and a project member need not pass the narrower `workspace.view` check.
  const [workspace] = await db.select({ name: workspaces.name }).from(workspaces).where(eq(workspaces.id, project.workspaceId));

  return (
    <>
      <ProjectNav
        wsSlug={ws}
        workspaceName={workspace?.name ?? ws}
        projectKey={project.key}
        projectName={project.name}
        archived={project.archivedAt !== null}
      />
      {children}
    </>
  );
}
