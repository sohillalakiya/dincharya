import Link from "next/link";
import { notFound } from "next/navigation";
import { assertCan } from "@/server/authz";
import { db } from "@/server/db";
import { listWorkspaces } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { CreateWorkspaceForm } from "./create-workspace-form";
import { WorkspaceAdminsForm } from "./workspace-admins";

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

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">Workspaces</h1>

      <CreateWorkspaceForm />

      <ul className="flex flex-col gap-1">
        {workspaces.length === 0 && <p className="text-sm text-muted-foreground">No workspaces yet.</p>}
        {workspaces.map((ws) => (
          <li key={ws.id}>
            <Link href={`/w/${ws.slug}/settings/schedule`} className="rounded px-2 py-1.5 text-sm hover:bg-muted">
              {ws.name} <span className="text-muted-foreground">({ws.slug})</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="text-lg font-semibold">Workspace admins</h2>
      <WorkspaceAdminsForm workspaces={workspaces} />
    </div>
  );
}
