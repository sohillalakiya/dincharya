import { redirect } from "next/navigation";
import { getActor } from "@/server/session";
import { ChangePasswordForm } from "./form";

// getActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function ChangePasswordPage() {
  const actor = await getActor();
  if (!actor) redirect("/login");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-xl font-semibold">Change your password</h1>
      <ChangePasswordForm />
    </main>
  );
}
