"use client";

import { CopyIcon, PlusIcon } from "lucide-react";
import { useId, useState } from "react";
import { toast } from "sonner";
import { ConfirmAction } from "@/components/confirm-action";
import { FormError } from "@/components/register/form-error";
import { RULED_EMPTY } from "@/components/register/ruled";
import { RuledSection } from "@/components/register/ruled-section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { formatDate } from "@/lib/format";
import { useAction } from "@/lib/use-action";
import { createApiTokenAction, revokeApiTokenAction } from "@/server/actions/api-tokens";
import type { ApiTokenRow } from "@/server/services/api-tokens";

const LIFETIMES = [
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
  { value: "365", label: "1 year" },
  { value: "never", label: "Never expires" },
] as const;

/**
 * "AI assistant access": the person's personal access tokens for the MCP server at `/api/mcp`. A token
 * is shown once, in the dialog that made it, with the setup to paste into an AI client.
 */
export function ApiTokens({ tokens, timeZone }: { tokens: ApiTokenRow[]; timeZone: string }) {
  const [open, setOpen] = useState(false);

  return (
    <RuledSection
      id="api-tokens"
      title="AI assistant access"
      description="Tokens let an AI assistant such as Claude read and post your plans and EODs as you. Only you can see them."
      aside={
        <Button type="button" size="sm" variant="outline" onClick={() => setOpen(true)}>
          <PlusIcon />
          New token
        </Button>
      }
    >
      {tokens.length === 0 ? (
        <Empty className={RULED_EMPTY}>
          <EmptyHeader>
            <EmptyTitle>No tokens</EmptyTitle>
            <EmptyDescription>Make a token to connect an AI assistant to Dinacharya.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="flex flex-col">
          {tokens.map((token) => (
            <TokenRow key={token.id} token={token} timeZone={timeZone} />
          ))}
        </ul>
      )}
      <NewTokenDialog open={open} onOpenChange={setOpen} />
    </RuledSection>
  );
}

function TokenRow({ token, timeZone }: { token: ApiTokenRow; timeZone: string }) {
  const { run, error } = useAction();
  const details = [
    `Created ${formatDate(token.createdAt, timeZone)}`,
    token.lastUsedAt ? `last used ${formatDate(token.lastUsedAt, timeZone)}` : "never used",
    token.expiresAt ? `expires ${formatDate(token.expiresAt, timeZone)}` : "never expires",
  ].join(" · ");

  return (
    <li className="flex flex-col gap-2 border-b py-2.5 text-sm">
      <div className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="font-semibold">{token.name}</span>
          <span className="text-xs text-muted-foreground">
            <code className="font-mono">{token.tokenPrefix}…</code> · {details}
          </span>
        </div>
        <ConfirmAction
          label="Revoke"
          ariaLabel={`Revoke ${token.name}`}
          title={`Revoke "${token.name}"?`}
          description="Any AI assistant using this token loses access straight away. This cannot be undone."
          className="ml-auto border-transparent"
          onConfirm={() => run(() => revokeApiTokenAction({ id: token.id }), { success: "Token revoked" })}
        />
      </div>
      <FormError error={error} />
    </li>
  );
}

/** Asks for a name and a lifetime, then shows the new token once with the setup for an AI client. */
function NewTokenDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const id = useId();
  const { run, submitting, error, clearError } = useAction();
  const [name, setName] = useState("");
  const [lifetime, setLifetime] = useState<(typeof LIFETIMES)[number]["value"]>("90");
  const [shownToken, setShownToken] = useState<string | null>(null);

  function handleOpenChange(next: boolean) {
    if (submitting) return;
    onOpenChange(next);
  }

  // Cleared once the close animation has finished, so the closing dialog never flashes the empty form.
  function handleOpenChangeComplete(isOpen: boolean) {
    if (isOpen) return;
    setName("");
    setLifetime("90");
    setShownToken(null);
    clearError();
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const expiresInDays = lifetime === "never" ? null : (Number(lifetime) as 30 | 90 | 365);
    const result = await run(() => createApiTokenAction({ name, expiresInDays }), { success: "Token created" });
    if (result.ok) setShownToken(result.data.token);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange} onOpenChangeComplete={handleOpenChangeComplete}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{shownToken ? "Your new token" : "New token"}</DialogTitle>
          <DialogDescription>
            {shownToken
              ? "Copy it now: it is shown only once. Anyone with it can act as you, so keep it private."
              : "Name it after the assistant or computer that will use it, so you know which one to revoke."}
          </DialogDescription>
        </DialogHeader>
        {shownToken ? (
          <>
            <TokenSetup token={shownToken} />
            <DialogFooter>
              <Button type="button" onClick={() => handleOpenChange(false)}>
                Done
              </Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={handleCreate} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor={`${id}-name`}>Name</Label>
              <Input
                id={`${id}-name`}
                required
                autoFocus
                maxLength={60}
                placeholder="Claude Code on my laptop"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-lifetime`}>Expires</Label>
              <NativeSelect
                id={`${id}-lifetime`}
                className="w-48"
                value={lifetime}
                onChange={(e) => setLifetime(e.target.value as (typeof LIFETIMES)[number]["value"])}
              >
                {LIFETIMES.map((l) => (
                  <NativeSelectOption key={l.value} value={l.value}>
                    {l.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <FormError error={error} />
            <DialogFooter>
              <Button type="button" variant="outline" disabled={submitting} onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" loading={submitting}>
                Create token
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** The token, and the two ways to give it to an AI client, each with a copy button. */
function TokenSetup({ token }: { token: string }) {
  // Rendered only after a client-side create, so `window` is always there.
  const url = `${window.location.origin}/api/mcp`;
  const claudeCode = `claude mcp add --transport http dinacharya ${url} --header "Authorization: Bearer ${token}"`;
  const json = JSON.stringify(
    { mcpServers: { dinacharya: { type: "http", url, headers: { Authorization: `Bearer ${token}` } } } },
    null,
    2,
  );

  return (
    <div className="grid gap-4">
      <CopyBlock label="Token" value={token} />
      <CopyBlock label="Claude Code" value={claudeCode} />
      <CopyBlock label="Other MCP clients (JSON config)" value={json} multiline />
    </div>
  );
}

function CopyBlock({ label, value, multiline }: { label: string; value: string; multiline?: boolean }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Could not copy; select the text and copy it instead.");
    }
  }

  return (
    <div className="grid gap-1.5">
      <span className="text-xs font-semibold text-muted-foreground">{label}</span>
      <div className="flex items-start justify-between gap-2 rounded-[0.3rem] border border-dashed py-1.5 pr-1.5 pl-3">
        <output
          aria-label={label}
          className={`min-w-0 font-mono text-xs break-all select-all ${multiline ? "whitespace-pre-wrap" : ""}`}
        >
          {value}
        </output>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Copy ${label}`} onClick={copy}>
          <CopyIcon />
        </Button>
      </div>
    </div>
  );
}
