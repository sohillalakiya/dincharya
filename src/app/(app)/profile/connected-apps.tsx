"use client";

import { ConfirmAction } from "@/components/confirm-action";
import { FormError } from "@/components/register/form-error";
import { RULED_EMPTY } from "@/components/register/ruled";
import { RuledSection } from "@/components/register/ruled-section";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { formatDate } from "@/lib/format";
import { useAction } from "@/lib/use-action";
import { disconnectAppAction } from "@/server/actions/api-tokens";
import type { ConnectedApp } from "@/server/services/oauth-grants";

/**
 * "Connected apps" (`ISSUES.md` M2): AI apps the person allowed through OAuth sign-in, such as a
 * claude.ai custom connector, each with Disconnect. Personal tokens are the section above.
 */
export function ConnectedApps({ apps, mcpUrl, timeZone }: { apps: ConnectedApp[]; mcpUrl: string; timeZone: string }) {
  return (
    <RuledSection
      id="connected-apps"
      title="Connected apps"
      description="Apps you allowed by signing in from them, such as a Claude connector. They act as you, with your rights."
    >
      {apps.length === 0 ? (
        <Empty className={RULED_EMPTY}>
          <EmptyHeader>
            <EmptyTitle>No connected apps</EmptyTitle>
            <EmptyDescription>
              To connect Claude on the web, add a custom connector with the URL <code className="font-mono">{mcpUrl}</code>, then sign in
              here when it asks.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="flex flex-col">
          {apps.map((app) => (
            <AppRow key={app.clientId} app={app} timeZone={timeZone} />
          ))}
        </ul>
      )}
    </RuledSection>
  );
}

function AppRow({ app, timeZone }: { app: ConnectedApp; timeZone: string }) {
  const { run, error } = useAction();
  const details = [
    app.connectedAt ? `Connected ${formatDate(app.connectedAt, timeZone)}` : null,
    app.lastActiveAt ? `last active ${formatDate(app.lastActiveAt, timeZone)}` : "not used yet",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="flex flex-col gap-2 border-b py-2.5 text-sm">
      <div className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="font-semibold">{app.name}</span>
          <span className="text-xs text-muted-foreground">{details}</span>
        </div>
        <ConfirmAction
          label="Disconnect"
          ariaLabel={`Disconnect ${app.name}`}
          title={`Disconnect "${app.name}"?`}
          description="It loses access straight away. To use it again, connect it again from the app."
          className="ml-auto border-transparent"
          onConfirm={() => run(() => disconnectAppAction({ clientId: app.clientId }), { success: "App disconnected" })}
        />
      </div>
      <FormError error={error} />
    </li>
  );
}
