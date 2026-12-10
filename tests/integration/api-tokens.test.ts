import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { resolveTokenActor } from "@/server/api-token-auth";
import { db } from "@/server/db";
import { apiTokens, user } from "@/server/db/schema";
import { createApiToken, listMyApiTokens, MAX_ACTIVE_TOKENS, revokeApiToken } from "@/server/services/api-tokens";
import { resetPasswordByEmail } from "@/server/services/users";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeOrg, makeUser } from "../helpers/factories";

const NOW = new Date("2026-12-09T08:00:00Z");
const DAY_MS = 24 * 60 * 60 * 1000;

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

async function setup() {
  const org = await makeOrg(db);
  const owner = await makeUser(db, { orgId: org.id, name: "Owner" });
  return { org, owner, actor: await actorFor(db, owner.id) };
}

const bearer = (token: string) => `Bearer ${token}`;

describe("createApiToken / listMyApiTokens", () => {
  test("returns the token once and stores only its hash and prefix", async () => {
    const { actor } = await setup();
    const { id, token } = await createApiToken(db, actor, { name: "Claude Code", expiresInDays: 90, now: NOW });

    const [row] = await db.select().from(apiTokens).where(eq(apiTokens.id, id));
    expect(row.tokenHash).not.toBe(token);
    expect(token.startsWith(row.tokenPrefix)).toBe(true);
    expect(row.expiresAt).toEqual(new Date(NOW.getTime() + 90 * DAY_MS));

    const list = await listMyApiTokens(db, actor, NOW);
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ id, name: "Claude Code", tokenPrefix: row.tokenPrefix });
    expect(list[0]).not.toHaveProperty("tokenHash");
  });

  test("never-expiring tokens have no expiry", async () => {
    const { actor } = await setup();
    const { id } = await createApiToken(db, actor, { name: "Laptop", expiresInDays: null, now: NOW });
    const [row] = await db.select().from(apiTokens).where(eq(apiTokens.id, id));
    expect(row.expiresAt).toBeNull();
  });

  test("a blank name gives VALIDATION", async () => {
    const { actor } = await setup();
    await expect(createApiToken(db, actor, { name: "  ", expiresInDays: 30, now: NOW })).rejects.toMatchObject({ code: "VALIDATION" });
  });

  test(`refuses more than ${MAX_ACTIVE_TOKENS} active tokens with CONFLICT; a revoked one frees a slot`, async () => {
    const { actor } = await setup();
    const ids: string[] = [];
    for (let i = 0; i < MAX_ACTIVE_TOKENS; i++) {
      ids.push((await createApiToken(db, actor, { name: `t${i}`, expiresInDays: 30, now: NOW })).id);
    }
    await expect(createApiToken(db, actor, { name: "one too many", expiresInDays: 30, now: NOW })).rejects.toMatchObject({
      code: "CONFLICT",
    });

    await revokeApiToken(db, actor, { id: ids[0], now: NOW });
    await expect(createApiToken(db, actor, { name: "fits again", expiresInDays: 30, now: NOW })).resolves.toBeTruthy();
  });

  test("lists only the actor's own active tokens", async () => {
    const { org, actor } = await setup();
    const other = await makeUser(db, { orgId: org.id });
    const otherActor = await actorFor(db, other.id);
    await createApiToken(db, otherActor, { name: "theirs", expiresInDays: 30, now: NOW });
    const revoked = await createApiToken(db, actor, { name: "revoked", expiresInDays: 30, now: NOW });
    await revokeApiToken(db, actor, { id: revoked.id, now: NOW });
    await createApiToken(db, actor, { name: "expired", expiresInDays: 30, now: new Date(NOW.getTime() - 31 * DAY_MS) });
    await createApiToken(db, actor, { name: "mine", expiresInDays: 30, now: NOW });

    expect((await listMyApiTokens(db, actor, NOW)).map((t) => t.name)).toEqual(["mine"]);
  });
});

describe("revokeApiToken", () => {
  test("someone else's token is NOT_FOUND and keeps working", async () => {
    const { org, actor } = await setup();
    const other = await makeUser(db, { orgId: org.id });
    const otherActor = await actorFor(db, other.id);
    const { id, token } = await createApiToken(db, otherActor, { name: "theirs", expiresInDays: 30, now: NOW });

    await expect(revokeApiToken(db, actor, { id, now: NOW })).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect(await resolveTokenActor(db, bearer(token), NOW)).not.toBeNull();
  });

  test("revoking twice, or a malformed id, is NOT_FOUND", async () => {
    const { actor } = await setup();
    const { id } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });
    await revokeApiToken(db, actor, { id, now: NOW });
    await expect(revokeApiToken(db, actor, { id, now: NOW })).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(revokeApiToken(db, actor, { id: "not-a-uuid", now: NOW })).rejects.toMatchObject({ code: "VALIDATION" });
  });
});

describe("resolveTokenActor", () => {
  test("a valid token gives its owner's actor and sets last_used_at", async () => {
    const { owner, actor } = await setup();
    const { id, token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });

    const resolved = await resolveTokenActor(db, bearer(token), NOW);
    expect(resolved).toMatchObject({ tokenId: id, actor: { userId: owner.id } });
    const [row] = await db.select().from(apiTokens).where(eq(apiTokens.id, id));
    expect(row.lastUsedAt).toEqual(NOW);
  });

  test("last_used_at is written at most once every 5 minutes", async () => {
    const { actor } = await setup();
    const { id, token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });
    await resolveTokenActor(db, bearer(token), NOW);
    await resolveTokenActor(db, bearer(token), new Date(NOW.getTime() + 60_000));
    let [row] = await db.select().from(apiTokens).where(eq(apiTokens.id, id));
    expect(row.lastUsedAt).toEqual(NOW);

    const later = new Date(NOW.getTime() + 6 * 60_000);
    await resolveTokenActor(db, bearer(token), later);
    [row] = await db.select().from(apiTokens).where(eq(apiTokens.id, id));
    expect(row.lastUsedAt).toEqual(later);
  });

  test("no header, a malformed header and an unknown token give null", async () => {
    await setup();
    expect(await resolveTokenActor(db, null, NOW)).toBeNull();
    expect(await resolveTokenActor(db, "Basic abc", NOW)).toBeNull();
    expect(await resolveTokenActor(db, bearer("dct_unknown"), NOW)).toBeNull();
  });

  test("a revoked token gives null", async () => {
    const { actor } = await setup();
    const { id, token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });
    await revokeApiToken(db, actor, { id, now: NOW });
    expect(await resolveTokenActor(db, bearer(token), NOW)).toBeNull();
  });

  test("an expired token gives null", async () => {
    const { actor } = await setup();
    const { token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });
    expect(await resolveTokenActor(db, bearer(token), new Date(NOW.getTime() + 30 * DAY_MS))).toBeNull();
  });

  test("a deactivated (banned) owner gives null", async () => {
    const { owner, actor } = await setup();
    const { token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });
    await db.update(user).set({ banned: true }).where(eq(user.id, owner.id));
    expect(await resolveTokenActor(db, bearer(token), NOW)).toBeNull();
  });

  test("an owner who must change their password gives null", async () => {
    const { owner, actor } = await setup();
    const { token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });
    await db.update(user).set({ mustChangePassword: true }).where(eq(user.id, owner.id));
    expect(await resolveTokenActor(db, bearer(token), NOW)).toBeNull();
  });

  test("an admin password reset revokes every token the user holds", async () => {
    const { owner, actor } = await setup();
    const { token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: NOW });

    await resetPasswordByEmail(db, { email: owner.email, newPassword: "a-new-real-password" });
    await db.update(user).set({ mustChangePassword: false }).where(eq(user.id, owner.id));

    expect(await resolveTokenActor(db, bearer(token), NOW)).toBeNull();
    const rows = await db.select().from(apiTokens).where(eq(apiTokens.userId, owner.id));
    expect(rows.every((r) => r.revokedAt !== null)).toBe(true);
  });
});
