import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { listProjects } from "@/server/queries/projects";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { CreateProjectForm, ProjectsTable } from "./projects-tab";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function ProjectsPage({ params }: { params: Promise<{ ws: string }> }) {
  const { ws } = await params;
  const actor = await requireActor();

  let workspace: Awaited<ReturnType<typeof getWorkspaceBySlug>>;
  let rows: Awaited<ReturnType<typeof listProjects>>;
  try {
    workspace = await getWorkspaceBySlug(db, actor, ws);
    rows = await listProjects(db, actor, workspace.id);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">Projects</h1>

      <ProjectsTable projects={rows} wsSlug={ws} />

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Create project</h2>
        <CreateProjectForm workspaceId={workspace.id} />
      </section>
    </div>
  );
}
