import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/server/db";
import { listWorkspaceMembers } from "@/server/queries/workspace-members";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { AddExistingUserForm, CreateUserForm, MembersTable } from "./users-tab";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function UsersPage({ params }: { params: Promise<{ ws: string }> }) {
  const { ws } = await params;
  const actor = await requireActor();

  let workspace: Awaited<ReturnType<typeof getWorkspaceBySlug>>;
  let members: Awaited<ReturnType<typeof listWorkspaceMembers>>;
  try {
    workspace = await getWorkspaceBySlug(db, actor, ws);
    members = await listWorkspaceMembers(db, actor, workspace.id);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  const activeCount = members.filter((m) => m.status === "active").length;

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Users</h2>
          </CardTitle>
          <CardDescription>
            {members.length} {members.length === 1 ? "person" : "people"} in this workspace, {activeCount} active.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MembersTable workspaceId={workspace.id} members={members} />
        </CardContent>
      </Card>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <section>
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>Create user</h2>
              </CardTitle>
              <CardDescription>A new account with a temporary password, added to this workspace.</CardDescription>
            </CardHeader>
            <CardContent>
              <CreateUserForm workspaceId={workspace.id} />
            </CardContent>
          </Card>
        </section>
        <section>
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>Add existing user</h2>
              </CardTitle>
              <CardDescription>Someone who already has an account, for example from another workspace.</CardDescription>
            </CardHeader>
            <CardContent>
              <AddExistingUserForm workspaceId={workspace.id} />
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
