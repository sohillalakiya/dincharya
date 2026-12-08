import { eq } from "drizzle-orm";
import { auth } from "./auth";
import type { createDb } from "./db";
import { organizations, user } from "./db/schema";

type Db = ReturnType<typeof createDb>;

export interface SeedInput {
  orgName?: string;
  superAdminEmail?: string;
  superAdminPassword?: string;
}

export interface SeedResult {
  orgCreated: boolean;
  superAdminCreated: boolean;
}

/**
 * Idempotent: creates the organisation and the first Super Admin if they
 * don't already exist. Never resets a password or creates a second Super Admin.
 */
export async function seed(db: Db, input: SeedInput): Promise<SeedResult> {
  const [existingOrg] = await db.select().from(organizations).limit(1);
  let org = existingOrg;
  let orgCreated = false;

  if (!org) {
    if (!input.orgName) {
      throw new Error("ORG_NAME is required");
    }
    [org] = await db.insert(organizations).values({ name: input.orgName }).returning();
    orgCreated = true;
  }

  // Only the first Super Admin comes from the seed; more are added on /admin (`grantSuperAdmin`, 2026-12-08).
  const [existingSuperAdmin] = await db.select().from(user).where(eq(user.isSuperAdmin, true)).limit(1);
  let superAdminCreated = false;

  if (!existingSuperAdmin) {
    if (!input.superAdminEmail) {
      throw new Error("SUPERADMIN_EMAIL is required");
    }
    if (!input.superAdminPassword) {
      throw new Error("SUPERADMIN_PASSWORD is required");
    }
    await auth.api.createUser({
      body: {
        email: input.superAdminEmail,
        password: input.superAdminPassword,
        name: "Super Admin",
        // Better Auth's own admin-plugin `role` (not our app's `isSuperAdmin`) must be "admin" too,
        // or the Super Admin's own session fails the admin plugin's internal permission check on
        // banUser/unbanUser/setUserPassword/revokeUserSessions.
        role: "admin",
        data: { orgId: org.id, isSuperAdmin: true, mustChangePassword: true },
      },
    });
    superAdminCreated = true;
  }

  return { orgCreated, superAdminCreated };
}
