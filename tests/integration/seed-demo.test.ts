import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { user, workspaces } from "@/server/db/schema";
import { seedDemo } from "@/server/seed-demo";
import { resetDb } from "../helpers/db";

const DEMO_EMAILS = [
  "admin@demo.test",
  "wsadmin@demo.test",
  "lead@demo.test",
  "asha@demo.test",
  "ravi@demo.test",
  "new@demo.test",
];

describe("seedDemo", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("running it twice on an empty database does not fail or duplicate users", async () => {
    await expect(seedDemo(db)).resolves.not.toThrow();
    await expect(seedDemo(db)).resolves.not.toThrow();

    for (const email of DEMO_EMAILS) {
      const rows = await db.select().from(user).where(eq(user.email, email));
      expect(rows).toHaveLength(1);
    }
  });

  test("seeds mustChangePassword correctly and creates both workspaces", async () => {
    await seedDemo(db);

    const [superAdmin] = await db.select().from(user).where(eq(user.email, "admin@demo.test"));
    expect(superAdmin.mustChangePassword).toBe(false);

    const [wendy] = await db.select().from(user).where(eq(user.email, "wsadmin@demo.test"));
    expect(wendy.mustChangePassword).toBe(false);

    const [nina] = await db.select().from(user).where(eq(user.email, "new@demo.test"));
    expect(nina.mustChangePassword).toBe(true);

    const slugs = (await db.select({ slug: workspaces.slug }).from(workspaces)).map((w) => w.slug).sort();
    expect(slugs).toEqual(["ops", "web-team"]);
  });
});
