import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, test } from "vitest";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { organizations } from "@/server/db/schema";

async function makeOrg() {
  const [org] = await db
    .insert(organizations)
    .values({ name: `org-${randomUUID()}` })
    .returning();
  return org;
}

describe("better auth wiring", () => {
  afterAll(async () => {
    await db.$client.end();
  });

  test("a user created through admin.createUser can sign in with email and password", async () => {
    const org = await makeOrg();
    const email = `${randomUUID()}@example.com`;

    await auth.api.createUser({
      body: {
        email,
        password: "a-fine-password",
        name: "Test User",
        data: { orgId: org.id },
      },
    });

    const result = await auth.api.signInEmail({
      body: { email, password: "a-fine-password" },
    });

    expect(result.user.email).toBe(email);
    expect(result.token).toBeTruthy();
  });

  test("signing up through the public sign-up endpoint is rejected", async () => {
    await expect(
      auth.api.signUpEmail({
        body: {
          email: `${randomUUID()}@example.com`,
          password: "a-fine-password",
          name: "Walk-in User",
        },
      }),
    ).rejects.toThrow();
  });

  test("a password of 9 characters is rejected", async () => {
    await expect(
      auth.api.resetPassword({
        body: { newPassword: "123456789", token: "any-token-value" },
      }),
    ).rejects.toThrow();
  });
});
