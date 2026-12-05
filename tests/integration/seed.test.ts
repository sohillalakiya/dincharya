import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { organizations, user } from "@/server/db/schema";
import { seed } from "@/server/seed";
import { resetDb } from "../helpers/db";

describe("seed", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("first run creates the organisation and the Super Admin", async () => {
    const result = await seed(db, {
      orgName: "Acme",
      superAdminEmail: `${randomUUID()}@example.com`,
      superAdminPassword: "a-fine-password",
    });

    expect(result).toEqual({ orgCreated: true, superAdminCreated: true });

    const [superAdmin] = await db.select().from(user).where(eq(user.isSuperAdmin, true));
    expect(superAdmin.isSuperAdmin).toBe(true);
    expect(superAdmin.mustChangePassword).toBe(true);
  });

  test("second run changes nothing", async () => {
    const input = {
      orgName: "Acme",
      superAdminEmail: `${randomUUID()}@example.com`,
      superAdminPassword: "a-fine-password",
    };
    await seed(db, input);

    const result = await seed(db, input);

    expect(result).toEqual({ orgCreated: false, superAdminCreated: false });

    const orgs = await db.select().from(organizations);
    expect(orgs).toHaveLength(1);

    const superAdmins = await db.select().from(user).where(eq(user.isSuperAdmin, true));
    expect(superAdmins).toHaveLength(1);
    expect(superAdmins[0].mustChangePassword).toBe(true);
  });

  test("throws when there is no Super Admin and no superAdminEmail", async () => {
    await expect(seed(db, { orgName: "Acme" })).rejects.toThrow("SUPERADMIN_EMAIL is required");
  });
});
