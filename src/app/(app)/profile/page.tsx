import { asc, eq, inArray } from "drizzle-orm";
import { BackButton } from "@/components/back-button";
import { PageContainer } from "@/components/page-header";
import { db } from "@/server/db";
import { user, workspaces } from "@/server/db/schema";
import { listMyApiTokens } from "@/server/services/api-tokens";
import { MCP_RESOURCE } from "@/server/auth";
import { listMyMcpActivity } from "@/server/services/mcp-activity";
import { listConnectedApps } from "@/server/services/oauth-grants";
import { requireActor } from "@/server/session";
import { ApiTokens } from "./api-tokens";
import { ConnectedApps } from "./connected-apps";
import { ProfileForm } from "./form";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

/**
 * The signed-in person's own account details (user's call, 2026-12-08): the name can be changed, the
 * email can't. Also their AI assistant (MCP) tokens.
 */
export default async function ProfilePage() {
  const actor = await requireActor();
  const workspaceIds = Object.keys(actor.workspaceRoles);
  const [[me], tokens, activity, apps, [firstWorkspace]] = await Promise.all([
    db.select({ name: user.name, email: user.email }).from(user).where(eq(user.id, actor.userId)),
    listMyApiTokens(db, actor, new Date()),
    listMyMcpActivity(db, actor),
    listConnectedApps(db, actor),
    workspaceIds.length
      ? db.select({ timezone: workspaces.timezone }).from(workspaces).where(inArray(workspaces.id, workspaceIds)).orderBy(asc(workspaces.name)).limit(1)
      : Promise.resolve([]),
  ]);
  // Token dates are shown in the person's (first) workspace's timezone, as every other timestamp is.
  const timeZone = firstWorkspace?.timezone ?? "UTC";

  return (
    <PageContainer className="max-w-3xl space-y-8">
      <header className="flex flex-col gap-1.5">
        <BackButton fallback="/today" className="mb-1.5" />
        <h1 className="text-3xl font-extrabold tracking-[-0.015em]">Profile</h1>
        <p className="text-sm text-muted-foreground">Your name, and the tokens that let an AI assistant work as you.</p>
      </header>
      <ProfileForm name={me.name} email={me.email} />
      <ApiTokens tokens={tokens} activity={activity} timeZone={timeZone} />
      <ConnectedApps apps={apps} mcpUrl={MCP_RESOURCE} timeZone={timeZone} />
    </PageContainer>
  );
}
