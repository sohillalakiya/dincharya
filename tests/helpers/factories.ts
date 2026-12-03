import { randomUUID } from "node:crypto";
import type { createDb } from "@/server/db";
import { organizations } from "@/server/db/schema";

type Db = ReturnType<typeof createDb>;

export async function makeOrg(db: Db, overrides: Partial<typeof organizations.$inferInsert> = {}) {
  const [org] = await db
    .insert(organizations)
    .values({ name: `org-${randomUUID()}`, ...overrides })
    .returning();
  return org;
}
