"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // With cacheComponents, Next keeps a page you leave alive in the background and shows it again as
  // it was. Without this, the next visit to /login would find the form still "submitting" (a spinner
  // on a disabled button). This cleanup runs when the page is set aside. It must never clear the
  // fields: React's development Strict Mode also runs it once right after the page becomes
  // interactive, and would wipe whatever was typed in that moment. The password is cleared on a
  // successful sign-in instead (below).
  useEffect(
    () => () => {
      setSubmitting(false);
      setError(null);
    },
    [],
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    // Reached from an AI app's OAuth sign-in (M2), the page's query is carried along by the auth
    // client, and the answer says where the sign-in continues: the consent page, or back to the app.
    const { data, error: signInError } = await authClient.signIn.email({ email, password });

    if (signInError) {
      setSubmitting(false);
      // An AI app's sign-in link is signed and lasts 10 minutes; an old or altered one is refused.
      const expiredLink = (signInError as { error?: string; code?: string }).error === "invalid_signature" || signInError.code === "INVALID_SIGNATURE";
      setError(
        signInError.status === 429
          ? "Too many attempts. Try again later."
          : expiredLink
            ? "This sign-in link has expired. Start connecting again from the app."
            : "Email or password is wrong",
      );
      return;
    }

    // Signed in: the password is no longer needed, and the page may be kept in the background.
    setPassword("");
    const next = data as { redirect?: boolean; url?: string } | null;
    if (next?.redirect && next.url) {
      window.location.assign(next.url);
      return;
    }
    // Stays "submitting" (spinner on) until the next page replaces this one.
    router.push("/today");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h1 className="border-b-2 border-rule-strong pb-2 text-3xl font-extrabold tracking-[-0.015em]">Log in</h1>
        <p className="text-sm text-muted-foreground">Use the email and password your admin gave you.</p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            required
            autoFocus
            autoComplete="email"
            placeholder="you@company.com"
            className="h-9"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            required
            autoComplete="current-password"
            className="h-9"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && (
          <p role="alert" className="border-l-2 border-destructive py-1 pl-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="mt-1 w-full" loading={submitting}>
          Log in
        </Button>
      </form>
    </div>
  );
}
