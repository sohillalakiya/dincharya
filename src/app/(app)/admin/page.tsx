import { BuildingIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer, PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { assertCan } from "@/server/authz";
import { db } from "@/server/db";
import { listWorkspaceAdmins, listWorkspaces } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { CreateWorkspaceForm } from "./create-workspace-form";
import { WorkspaceAdminsForm, WorkspaceAdminsRoster } from "./workspace-admins";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

/** A ruled table's column head (DESIGN.md, "The Ruled Table Rule"). */
const HEAD = "text-[0.6875rem] font-bold tracking-[0.12em] text-muted-foreground uppercase";

export default async function AdminPage() {
  const actor = await requireActor();

  try {
    assertCan(actor, "workspace.create", { type: "org" });
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  const workspaces = await listWorkspaces(db, actor);
  const adminsByWorkspace = await Promise.all(workspaces.map((ws) => listWorkspaceAdmins(db, ws.id)));

  // No other heading on this page may contain "Workspaces": the auth spec finds the page by that heading.
  return (
    <PageContainer>
      <PageHeader title="Workspaces" description="Create workspaces and choose who runs them." />

      <div className="flex flex-col gap-10">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <section className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-col gap-1">
              <p className="text-lg leading-tight font-bold">All workspaces</p>
              <p className="text-sm text-muted-foreground">Open a workspace to change its schedule, users and projects.</p>
            </div>
            {workspaces.length === 0 ? (
              <Empty className="border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <BuildingIcon />
                  </EmptyMedia>
                  <EmptyTitle>No workspaces yet</EmptyTitle>
                  <EmptyDescription>Create the first one with the form alongside.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <Table className="border-t-2 border-rule-strong">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className={HEAD}>Name</TableHead>
                    <TableHead className={HEAD}>Slug</TableHead>
                    <TableHead className={HEAD}>Timezone</TableHead>
                    <TableHead className={`${HEAD} text-right`}>Projects</TableHead>
                    <TableHead className={`${HEAD} text-right`}>Members</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workspaces.map((ws) => (
                    <TableRow key={ws.id}>
                      <TableCell className="font-medium">
                        <Link href={`/w/${ws.slug}/settings`} className="hover:underline">
                          {ws.name}
                        </Link>
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">{ws.slug}</TableCell>
                      <TableCell className="text-muted-foreground">{ws.timezone}</TableCell>
                      <TableCell className="text-right tabular-nums">{ws.projectCount}</TableCell>
                      <TableCell className="text-right tabular-nums">{ws.memberCount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </section>

          <Card>
            <CardHeader>
              <CardTitle>New workspace</CardTitle>
              <CardDescription>The schedule can be changed later in the workspace&apos;s settings.</CardDescription>
            </CardHeader>
            <CardContent>
              <CreateWorkspaceForm />
            </CardContent>
          </Card>
        </div>

        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl leading-tight font-bold">Workspace admins</h2>
            <p className="text-sm text-muted-foreground">Admins manage a workspace&apos;s users, projects and schedule.</p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
            <section className="flex min-w-0 flex-col gap-3">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg leading-tight font-bold">Current admins</h3>
                <p className="text-sm text-muted-foreground">Grouped by workspace.</p>
              </div>
              {workspaces.length === 0 ? (
                <p className="text-sm text-muted-foreground">No admins yet.</p>
              ) : (
                <div className="flex flex-col gap-6">
                  {workspaces.map((ws, i) => (
                    <WorkspaceAdminsRoster key={ws.id} workspaceId={ws.id} workspaceName={ws.name} admins={adminsByWorkspace[i]} />
                  ))}
                </div>
              )}
            </section>

            <Card>
              <CardHeader>
                <CardTitle>Add a workspace admin</CardTitle>
                <CardDescription>Make an existing user an admin, or create an account for a new one.</CardDescription>
              </CardHeader>
              <CardContent>
                <WorkspaceAdminsForm workspaces={workspaces} />
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
