import { eq } from "drizzle-orm";
import { BackButton } from "@/components/back-button";
import { PageContainer } from "@/components/page-header";
import { db } from "@/server/db";
import { user } from "@/server/db/schema";
import { requireActor } from "@/server/session";
import { ProfileForm } from "./form";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

/** The signed-in person's own account details (user's call, 2026-12-08): the name can be changed, the email can't. */
export default async function ProfilePage() {
  const actor = await requireActor();
  const [me] = await db.select({ name: user.name, email: user.email }).from(user).where(eq(user.id, actor.userId));

  return (
    <PageContainer className="max-w-3xl space-y-8">
      <header className="flex flex-col gap-1.5">
        <BackButton fallback="/today" className="mb-1.5" />
        <h1 className="text-3xl font-extrabold tracking-[-0.015em]">Profile</h1>
        <p className="text-sm text-muted-foreground">How your name appears to everyone in your workspaces.</p>
      </header>
      <ProfileForm name={me.name} email={me.email} />
    </PageContainer>
  );
}
