import { notFound } from "next/navigation";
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

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">Users</h1>

      <MembersTable workspaceId={workspace.id} members={members} />

      <div className="grid gap-6 md:grid-cols-2">
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Create user</h2>
          <CreateUserForm workspaceId={workspace.id} />
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Add existing user</h2>
          <AddExistingUserForm workspaceId={workspace.id} />
        </section>
      </div>
    </div>
  );
}
