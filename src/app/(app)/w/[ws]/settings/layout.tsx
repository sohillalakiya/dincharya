import { notFound } from "next/navigation";
import { assertCan } from "@/server/authz";
import { db } from "@/server/db";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
import { SettingsTabs } from "./settings-tabs";

// requireActor() reads headers() on every request, so this subtree can't be prerendered.
export const instant = false;

export default async function WorkspaceSettingsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ ws: string }>;
}) {
  const { ws } = await params;
  const actor = await requireActor();

  // /w/[ws]/layout.tsx above already gates the subtree on `workspace.view`; settings adds its own
  // `workspace.manage` check on top (WS admin or Super Admin only).
  try {
    const workspace = await getWorkspaceBySlug(db, actor, ws);
    assertCan(actor, "workspace.manage", { type: "workspace", workspaceId: workspace.id });
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <>
      <SettingsTabs slug={ws} />
      {children}
    </>
  );
}
