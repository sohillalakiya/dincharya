import { eq } from "drizzle-orm";
import type { createDb } from "../../src/server/db";
import { user } from "../../src/server/db/schema";
import { createProject } from "../../src/server/services/projects";
import { createWsAdmin } from "../../src/server/services/users";
import { createWorkspace } from "../../src/server/services/workspaces";
import { loadActor } from "../../src/server/session";

type Db = ReturnType<typeof createDb>;

export const WEB_TEAM_SLUG = "web-team";
export const WEB_PROJECT_KEY = "WEB";
export const WENDY_EMAIL = "wendy@e2e.test";
export const WENDY_PASSWORD = "Wendy-pass-123";

/**
 * Workspace Admin e2e fixture: workspace Web Team (slug `web-team`), Wendy as its WS admin (a known
 * password, `mustChangePassword` false so she can log straight in), and project WEB. Built through the
 * real services with the seeded Super Admin's actor, the same way `seed-demo.ts` builds its roster --
 * `seedDemo` itself can't run here because it looks up `admin@demo.test`, which `seed()` never creates
 * once a Super Admin already exists.
 */
export async function setupWorkspaceAdminFixture(db: Db, superAdminEmail: string): Promise<void> {
  const [superAdmin] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, superAdminEmail.toLowerCase()));
  if (!superAdmin) throw new Error("Seeded Super Admin not found");

  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const ws = await createWorkspace(db, adminActor, { name: "Web Team", slug: WEB_TEAM_SLUG });

  await createWsAdmin(db, adminActor, {
    workspaceId: ws.id,
    name: "Wendy",
    email: WENDY_EMAIL,
    tempPassword: WENDY_PASSWORD,
  });
  // createWsAdmin hardcodes mustChangePassword: true for any user it creates (correct for real
  // onboarding); Wendy needs to log straight in for this fixture, so clear it like seed-demo.ts does.
  await db.update(user).set({ mustChangePassword: false }).where(eq(user.email, WENDY_EMAIL));

  await createProject(db, adminActor, { workspaceId: ws.id, name: "Website", key: WEB_PROJECT_KEY });
}
