import { notFound } from "next/navigation";
import { Pager } from "@/components/pager";
import { pageWindow, parsePageSize } from "@/lib/paging";
import { db } from "@/server/db";
import { listWorkspaceMembers } from "@/server/queries/workspace-members";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { RuledSection } from "@/components/register/ruled-section";
import { AddExistingUserForm, CreateUserForm, MembersTable } from "./users-tab";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function UsersPage({
  params,
  searchParams,
}: {
  params: Promise<{ ws: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { ws } = await params;
  const sp = await searchParams;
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
  // Paged like the Work items list (user's call, 2026-12-08): a workspace's members are few, so the
  // page slices the full list here and the description still counts everyone.
  const pageSize = parsePageSize(sp.size);
  const paging = pageWindow(members.length, sp.page, pageSize);

  // The register first, then the two ways to add to it, each a ruled section of its own (no cards).
  return (
    <div className="flex flex-col gap-12">
      <RuledSection
        id="users-register"
        title="Users"
        description={`${members.length} ${members.length === 1 ? "person" : "people"} in this workspace, ${activeCount} active.`}
      >
        <div className="flex flex-col gap-4">
          <MembersTable workspaceId={workspace.id} members={members.slice(paging.start, paging.end)} />
          <Pager
            label="User pages"
            page={paging.page}
            pageCount={paging.pageCount}
            start={paging.start}
            end={paging.end}
            total={members.length}
            pageSize={pageSize}
          />
        </div>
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
