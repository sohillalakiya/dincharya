import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InkTag } from "@/components/ink-tag";
import { buttonVariants } from "@/components/ui/button";
import { db } from "@/server/db";
import { getProjectByKey, listProjectMemberCandidates, listProjectMembers } from "@/server/queries/projects";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { RuledSection } from "@/components/register/ruled-section";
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

  // The project's own register, headed like the Board: its key in the heavy condensed cut beside the
  // name. The heading still reads "Website (WEB) members" to assistive technology.
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-3">
        <div>
          <Link
            href={`/w/${ws}/settings/projects`}
            className={buttonVariants({ size: "sm", variant: "ghost", className: "-ml-2 text-muted-foreground" })}
          >
            <ArrowLeftIcon aria-hidden="true" />
            All projects
          </Link>
        </div>
        <RuledSection
          id="project-members"
          title={
            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span aria-hidden="true" className="font-condensed text-[2.5rem] leading-[0.9] font-black tracking-[0.01em]">
                {project.key}
              </span>
              <span>
                {project.name}
                <span className="sr-only"> ({project.key})</span> members
              </span>
            </span>
          }
          description={`${members.length} ${members.length === 1 ? "person" : "people"} on this project. Leads can edit all of its work items.`}
          aside={project.archivedAt !== null ? <InkTag>Archived</InkTag> : undefined}
        >
          <MembersTable projectId={project.id} projectName={project.name} members={members} timezone={project.workspaceTimezone} />
        </RuledSection>
      </div>

      <RuledSection id="project-add-member" title="Add member" description="Only active members of this workspace can join its projects.">
        <AddMemberForm projectId={project.id} candidates={candidates} />
      </RuledSection>
    </div>
  );
}
