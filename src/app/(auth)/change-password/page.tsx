import { redirect } from "next/navigation";
import { getActor } from "@/server/session";
import { ChangePasswordForm } from "./form";

// getActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function ChangePasswordPage() {
  const actor = await getActor();
  if (!actor) redirect("/login");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h1 className="border-b-2 border-rule-strong pb-2 text-3xl font-extrabold tracking-[-0.015em]">
          Change your password
        </h1>
        <p className="text-sm text-muted-foreground">
          {actor.mustChangePassword
            ? "You're using a temporary password. Choose your own to continue."
            : "Enter your current password, then choose a new one."}
        </p>
      </div>
      <ChangePasswordForm />
    </div>
  );
}
