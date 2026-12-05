import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { listWorkspaceMembers } from "@/server/queries/workspace-members";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { RuledSection } from "@/components/register/ruled-section";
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

  // The register first, then the two ways to add to it, each a ruled section of its own (no cards).
  return (
    <div className="flex flex-col gap-12">
      <RuledSection
        id="users-register"
        title="Users"
        description={`${members.length} ${members.length === 1 ? "person" : "people"} in this workspace, ${activeCount} active.`}
      >
        <MembersTable workspaceId={workspace.id} members={members} />
      </RuledSection>

      <RuledSection
        id="users-create"
        title="Create user"
        description="A new account with a temporary password, added to this workspace."
      >
        <CreateUserForm workspaceId={workspace.id} />
      </RuledSection>

      <RuledSection
        id="users-add-existing"
        title="Add existing user"
        description="Someone who already has an account, for example from another workspace."
      >
        <AddExistingUserForm workspaceId={workspace.id} />
      </RuledSection>
    </div>
  );
}
