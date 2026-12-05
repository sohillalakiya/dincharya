import { notFound } from "next/navigation";
import { PageContainer, PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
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
  let workspace: Awaited<ReturnType<typeof getWorkspaceBySlug>>;
  try {
    workspace = await getWorkspaceBySlug(db, actor, ws);
    assertCan(actor, "workspace.manage", { type: "workspace", workspaceId: workspace.id });
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  // The header names the workspace on every tab, so an admin of several workspaces always knows
  // which one they are changing. Each tab's page renders inside the same container.
  return (
    <PageContainer>
      <div className="space-y-4">
        <PageHeader
          title={workspace.name}
          description={
            <span className="flex flex-wrap items-center gap-2">
              Workspace settings
              <Badge variant="outline" className="font-mono">
                {workspace.slug}
              </Badge>
            </span>
          }
        />
        <SettingsTabs slug={ws} />
      </div>
      {children}
    </PageContainer>
  );
}
