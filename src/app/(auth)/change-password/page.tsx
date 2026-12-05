import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getActor } from "@/server/session";
import { ChangePasswordForm } from "./form";

// getActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function ChangePasswordPage() {
  const actor = await getActor();
  if (!actor) redirect("/login");

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          <h1>Change your password</h1>
        </CardTitle>
        <CardDescription>
          {actor.mustChangePassword
            ? "You're using a temporary password. Choose your own to continue."
            : "Enter your current password, then choose a new one."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChangePasswordForm />
      </CardContent>
    </Card>
  );
}
