import { describe, expect, test } from "vitest";
import { directDatabaseUrl, shouldMigrateOnBuild } from "@/server/db/migrate-on-build";

describe("shouldMigrateOnBuild", () => {
  test("a Vercel production build migrates", () => {
    expect(shouldMigrateOnBuild({ VERCEL_ENV: "production" })).toBe(true);
  });

  test.each([{ VERCEL_ENV: "preview" }, { VERCEL_ENV: "development" }, {}, { CI: "true" }])("%j does not", (env) => {
    expect(shouldMigrateOnBuild(env)).toBe(false);
  });

  test("MIGRATE_ON_BUILD=1 opts any host in", () => {
    expect(shouldMigrateOnBuild({ MIGRATE_ON_BUILD: "1" })).toBe(true);
  });
});

describe("directDatabaseUrl", () => {
  test("drops -pooler from a Neon pooled host and keeps everything else", () => {
    expect(
      directDatabaseUrl("postgresql://u:p@ep-shy-glade-123-pooler.c-5.ap-southeast-1.aws.neon.tech/db?sslmode=require&channel_binding=require"),
    ).toBe("postgresql://u:p@ep-shy-glade-123.c-5.ap-southeast-1.aws.neon.tech/db?sslmode=require&channel_binding=require");
  });

  test("leaves a Neon direct host, a local URL and garbage unchanged", () => {
    const direct = "postgresql://u:p@ep-shy-glade-123.c-5.ap-southeast-1.aws.neon.tech/db?sslmode=require";
    expect(directDatabaseUrl(direct)).toBe(direct);
    expect(directDatabaseUrl("postgres://postgres:postgres@localhost:5433/dinacharya")).toBe("postgres://postgres:postgres@localhost:5433/dinacharya");
    expect(directDatabaseUrl("not a url")).toBe("not a url");
  });
});
