import Link from "next/link";
import { notFound } from "next/navigation";
import { RULED_EMPTY, RULED_HEAD, RULED_TABLE } from "@/components/register/ruled";
import { RuledSection } from "@/components/register/ruled-section";
import { BackButton } from "@/components/back-button";
import { PageContainer } from "@/components/page-header";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { assertCan } from "@/server/authz";
import { db } from "@/server/db";
import { listSuperAdmins, listWorkspaceAdmins, listWorkspaces } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { CreateWorkspaceForm } from "./create-workspace-form";
import { SuperAdminForm, SuperAdminsRoster } from "./super-admins";
import { WorkspaceAdminsForm, WorkspaceAdminsRoster } from "./workspace-admins";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function AdminPage() {
  const actor = await requireActor();

  try {
    assertCan(actor, "workspace.create", { type: "org" });
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  const workspaces = await listWorkspaces(db, actor);
  const [adminsByWorkspace, superAdmins] = await Promise.all([
    Promise.all(workspaces.map((ws) => listWorkspaceAdmins(db, ws.id))),
    listSuperAdmins(db, actor),
  ]);

  // One page read top to bottom, no boxes: the workspaces register under the page title, the form that
  // adds to it, then the admins grouped by workspace and the form that adds one. Every heading stands
  // on a 2px ink rule. No other heading on this page may contain "Workspaces": the auth spec finds the
  // page by that heading, which is why the register's caption is a paragraph.
  return (
    <PageContainer className="space-y-6">
      <BackButton fallback="/today" className="-mb-3" />
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1 className="text-3xl font-extrabold tracking-[-0.015em]">Workspaces</h1>
        <p className="text-[0.9375rem] text-muted-foreground">Create workspaces and choose who runs them.</p>
      </header>

      <div className="flex flex-col gap-12">
        <section aria-label="All workspaces" className="flex flex-col">
          {/* The register's own line on its 2px rule: a printed count, then how to use the register. */}
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-rule-strong pb-2.5">
            <span className="flex items-baseline gap-1.5">
              <span className="font-condensed text-2xl leading-none font-extrabold tabular-nums">{workspaces.length}</span>
              <span className="text-[0.8125rem] font-semibold">{workspaces.length === 1 ? "workspace" : "workspaces"}</span>
            </span>
            <span className="text-sm text-muted-foreground">Open a workspace to change its schedule, users and projects.</span>
          </p>
          {workspaces.length === 0 ? (
            <Empty className={RULED_EMPTY}>
              <EmptyHeader>
                <EmptyTitle>No workspaces yet</EmptyTitle>
                <EmptyDescription>Create the first one with the form below.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <Table className={RULED_TABLE}>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className={RULED_HEAD}>Name</TableHead>
                  <TableHead className={`${RULED_HEAD} hidden sm:table-cell`}>Slug</TableHead>
                  <TableHead className={`${RULED_HEAD} hidden md:table-cell`}>Timezone</TableHead>
                  <TableHead className={`${RULED_HEAD} text-right`}>Projects</TableHead>
                  <TableHead className={`${RULED_HEAD} text-right`}>Members</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workspaces.map((ws) => (
                  <TableRow key={ws.id}>
                    <TableCell className="py-3 font-semibold">
                      <Link href={`/w/${ws.slug}/settings/users`} className="underline-offset-4 hover:underline">
                        {ws.name}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden py-3 text-muted-foreground sm:table-cell">{ws.slug}</TableCell>
                    <TableCell className="hidden py-3 text-muted-foreground md:table-cell">{ws.timezone}</TableCell>
                    <TableCell className="py-3 text-right tabular-nums">{ws.projectCount}</TableCell>
                    <TableCell className="py-3 text-right tabular-nums">{ws.memberCount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </section>

        <RuledSection id="admin-new-workspace" title="New workspace" description="The schedule can be changed later in the workspace's settings.">
          <CreateWorkspaceForm />
        </RuledSection>

        <RuledSection id="admin-workspace-admins" title="Workspace admins" description="Admins manage a workspace's users, projects and schedule.">
          {workspaces.length === 0 ? (
            <p className="border-b border-dashed py-4 text-sm text-muted-foreground">No admins yet.</p>
          ) : (
            <div className="flex flex-col gap-6 pt-5">
              {workspaces.map((ws, i) => (
                <WorkspaceAdminsRoster key={ws.id} workspaceId={ws.id} workspaceName={ws.name} admins={adminsByWorkspace[i]} />
              ))}
            </div>
          )}
        </RuledSection>

        <RuledSection
          id="admin-add-admin"
          title="Add a workspace admin"
          description="Make an existing user an admin, or create an account for a new one."
        >
          <WorkspaceAdminsForm workspaces={workspaces} />
        </RuledSection>

        <RuledSection
          id="admin-super-admins"
          title="Super Admins"
          description="A Super Admin can do everything, in every workspace. Nobody can remove their own access, and the last one can't be removed."
        >
          <SuperAdminsRoster superAdmins={superAdmins} viewerId={actor.userId} />
        </RuledSection>

        <RuledSection
          id="admin-add-super-admin"
          title="Add a Super Admin"
          description="Make an existing user a Super Admin, or create an account for a new one."
        >
          <SuperAdminForm />
        </RuledSection>
      </div>
    </PageContainer>
  );
}
