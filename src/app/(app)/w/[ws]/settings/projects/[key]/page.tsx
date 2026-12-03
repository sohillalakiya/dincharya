import { notFound } from "next/navigation";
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
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">
        {project.name} <span className="font-mono text-base text-muted-foreground">({project.key})</span> members
      </h1>

      <MembersTable projectId={project.id} members={members} />

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Add member</h2>
        <AddMemberForm projectId={project.id} candidates={candidates} />
      </section>
    </div>
  );
}
