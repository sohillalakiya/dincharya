import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

  const archivedCount = rows.filter((r) => r.archivedAt !== null).length;

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg leading-tight font-bold">Projects</h2>
          <p className="text-sm text-muted-foreground">
            {rows.length === 0
              ? "Projects group work items and the people who work on them."
              : `${rows.length} ${rows.length === 1 ? "project" : "projects"}${archivedCount > 0 ? `, ${archivedCount} archived` : ""}. Open Members to choose who works on each one.`}
          </p>
        </div>
        <ProjectsTable projects={rows} wsSlug={ws} />
      </section>

      <section>
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>
              <h2>Create project</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CreateProjectForm workspaceId={workspace.id} />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
