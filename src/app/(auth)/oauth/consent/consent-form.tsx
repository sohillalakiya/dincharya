"use client";

import { useState } from "react";
import { FormError } from "@/components/register/form-error";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";

/**
 * Allow or Deny for an app's OAuth request. The auth client adds the page's signed query to the
 * request; the answer is where to go next: back to the app, with a code (Allow) or an error (Deny).
 */
export function ConsentForm({ appName }: { appName: string }) {
  const [pending, setPending] = useState<"allow" | "deny" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function answer(accept: boolean) {
    setPending(accept ? "allow" : "deny");
    setError(null);
    const { data, error: consentError } = await authClient.$fetch<{ redirect?: boolean; url?: string }>("/oauth2/consent", {
      method: "POST",
      body: { accept },
    });
    if (consentError || !data?.url) {
      setPending(null);
      setError("Something went wrong. Start connecting again from the app.");
      return;
    }
    // Stays pending (spinner on) until the app's page replaces this one.
    window.location.assign(data.url);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button type="button" disabled={pending !== null} aria-busy={pending === "allow"} onClick={() => answer(true)}>
          {pending === "allow" && <Spinner />}
          Allow {appName}
        </Button>
        <Button type="button" variant="outline" disabled={pending !== null} aria-busy={pending === "deny"} onClick={() => answer(false)}>
          {pending === "deny" && <Spinner />}
          Deny
        </Button>
      </div>
      <FormError error={error} />
    </div>
  );
}
