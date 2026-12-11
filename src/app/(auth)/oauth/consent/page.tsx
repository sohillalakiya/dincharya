import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { oauthClient, user } from "@/server/db/schema";
import { requireActor } from "@/server/session";
import { ConsentForm } from "./consent-form";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

/** The host this sign-in sends the person back to, with the code. */
function hostOf(uri: string | undefined): string | null {
  try {
    return uri ? new URL(uri).host : null;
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
  // From the signed query: changing it breaks the Allow. An app may register several return addresses,
  // so the one shown is the one this request uses, not the app's first.
  const redirectUri = typeof sp.redirect_uri === "string" ? sp.redirect_uri : undefined;
  const [[app], [me]] = await Promise.all([
    clientId
      ? db.select({ name: oauthClient.name, redirectUris: oauthClient.redirectUris }).from(oauthClient).where(eq(oauthClient.clientId, clientId))
      : Promise.resolve([]),
    db.select({ name: user.name, email: user.email }).from(user).where(eq(user.id, actor.userId)),
  ]);

  const host = hostOf(redirectUri);
  // The plugin checked redirect_uri against the app's registered ones (loopback on any port, RFC 8252)
  // before sending the person here, and the query is signed, so it is shown as it is.
  if (!app || !host) {
    return (
      <div className="flex flex-col gap-2">
        <h1 className="border-b-2 border-rule-strong pb-2 text-3xl font-extrabold tracking-[-0.015em]">Connect an app</h1>
        <p className="text-sm text-muted-foreground">This link has expired or is broken. Start connecting again from the app.</p>
      </div>
    );
  }

  const appName = app.name ?? "An AI app";
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h1 className="border-b-2 border-rule-strong pb-2 text-3xl font-extrabold tracking-[-0.015em]">Connect {appName}?</h1>
        <p className="text-sm text-muted-foreground">
          {appName} wants to work in Dinacharya as you, {me?.name} ({me?.email}).
        </p>
        <p className="text-sm text-muted-foreground">
          Allowing sends you back to <span className="font-semibold text-foreground">{host}</span>. The name is the one the app gave
          itself: allow it only if you started connecting from that site.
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
