import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/server/db";
import { getProjectByKey, listProjectMemberCandidates, listProjectMembers } from "@/server/queries/projects";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { AddMemberForm, MembersTable } from "./members";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function ProjectMembersPage({ params }: { params: Promise<{ ws: string; key: string }> }) {
  const { ws, key } = await params;
  const actor = await requireActor();

  let project: Awaited<ReturnType<typeof getProjectByKey>>;
  let members: Awaited<ReturnType<typeof listProjectMembers>>;
  let candidates: Awaited<ReturnType<typeof listProjectMemberCandidates>>;
  try {
    project = await getProjectByKey(db, actor, ws, key);
    [members, candidates] = await Promise.all([
      listProjectMembers(db, actor, project.id),
      listProjectMemberCandidates(db, actor, project.id),
    ]);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <div>
            <Link
              href={`/w/${ws}/settings/projects`}
              className={buttonVariants({ size: "sm", variant: "ghost", className: "-ml-2 text-muted-foreground" })}
            >
              <ArrowLeftIcon aria-hidden="true" />
              All projects
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg leading-tight font-bold">
              {project.name} <span className="font-mono text-sm font-normal text-muted-foreground">({project.key})</span> members
            </h2>
            {project.archivedAt !== null && <Badge variant="outline">Archived</Badge>}
          </div>
          <p className="text-sm text-muted-foreground">
            {members.length} {members.length === 1 ? "person" : "people"} on this project. Leads can edit all of its work items.
          </p>
        </div>
        <MembersTable projectId={project.id} projectName={project.name} members={members} timezone={project.workspaceTimezone} />
      </section>

      <section>
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>
              <h2>Add member</h2>
            </CardTitle>
            <CardDescription>Only active members of this workspace can join its projects.</CardDescription>
          </CardHeader>
          <CardContent>
            <AddMemberForm projectId={project.id} candidates={candidates} />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
