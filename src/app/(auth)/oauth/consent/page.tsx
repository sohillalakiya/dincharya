import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { oauthClient, user } from "@/server/db/schema";
import { requireActor } from "@/server/session";
import { ConsentForm } from "./consent-form";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

/** The host an app sends people back to, shown so they can tell which app is asking. */
function redirectHost(uris: string[] | null | undefined): string | null {
  try {
    return uris?.[0] ? new URL(uris[0]).host : null;
  } catch {
    return null;
  }
}

/**
 * Where Better Auth's OAuth provider sends a signed-in person when an AI app (such as a claude.ai
 * connector) asks to act as them (`ISSUES.md` M2). Allow lets the app read and change what they can in
 * Dinacharya, through /api/mcp; Deny sends them back to the app with nothing granted.
 */
export default async function ConsentPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const actor = await requireActor();
  const sp = await searchParams;
  const clientId = typeof sp.client_id === "string" ? sp.client_id : null;
  const [[app], [me]] = await Promise.all([
    clientId
      ? db.select({ name: oauthClient.name, redirectUris: oauthClient.redirectUris }).from(oauthClient).where(eq(oauthClient.clientId, clientId))
      : Promise.resolve([]),
    db.select({ name: user.name, email: user.email }).from(user).where(eq(user.id, actor.userId)),
  ]);

  if (!app) {
    return (
      <div className="flex flex-col gap-2">
        <h1 className="border-b-2 border-rule-strong pb-2 text-3xl font-extrabold tracking-[-0.015em]">Connect an app</h1>
        <p className="text-sm text-muted-foreground">This link has expired or is broken. Start connecting again from the app.</p>
      </div>
    );
  }

  const appName = app.name ?? "An AI app";
  const host = redirectHost(app.redirectUris);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h1 className="border-b-2 border-rule-strong pb-2 text-3xl font-extrabold tracking-[-0.015em]">Connect {appName}?</h1>
        <p className="text-sm text-muted-foreground">
          {host ? (
            <>
              {appName} (<span className="font-medium text-foreground">{host}</span>) wants to work in Dinacharya as you
            </>
          ) : (
            <>{appName} wants to work in Dinacharya as you</>
          )}
          , {me?.name} ({me?.email}).
        </p>
      </div>
      <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
        <li>Read your plans, EODs, work items and the boards you can see.</li>
        <li>Make the changes you ask it to: plan, post your EOD, update items, raise blockers, record leave.</li>
        <li>It can do only what you can do in the app. Disconnect it any time on your Profile.</li>
      </ul>
      <ConsentForm appName={appName} />
    </div>
  );
}
