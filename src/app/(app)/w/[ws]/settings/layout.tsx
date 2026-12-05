import { notFound } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { PageContainer } from "@/components/page-header";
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
  // which one they are changing: its name as the page headline (as Today's is), "Workspace settings"
  // and the slug beside it, then the printed tabs. Each tab's page renders inside the same container.
  return (
    <PageContainer className="space-y-8">
      <header className="flex flex-col gap-5">
        <BackButton fallback="/today" className="-mb-2" />
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h1 className="text-3xl font-extrabold tracking-[-0.015em]">{workspace.name}</h1>
          <p className="text-[0.9375rem] text-muted-foreground">
            Workspace settings
            <span aria-hidden="true" className="px-2">
              /
            </span>
            <span className="sr-only">, slug </span>
            <span className="font-medium text-foreground/75">{workspace.slug}</span>
          </p>
        </div>
        <SettingsTabs slug={ws} />
      </header>
      {children}
    </PageContainer>
  );
}
