import path from "node:path";
import { defineConfig, devices } from "@playwright/test";
import { config } from "dotenv";

config({ path: path.join(__dirname, ".env.local") });

const PORT = 3100;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./tests/e2e",
  globalSetup: "./tests/e2e/global-setup.ts",
  // The production smoke test runs only through `pnpm test:smoke` (playwright.prod.config.ts).
  testIgnore: "smoke-prod.spec.ts",
  // All specs share one dev server, one test database, and Better Auth's login rate limiter: running
  // spec files in parallel workers can trip that rate limiter (and race on shared rows), so serialize.
  workers: 1,
  use: {
    baseURL,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm exec next dev --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      DATABASE_URL: process.env.TEST_DATABASE_URL ?? "",
      // Better Auth's origin check validates requests against this, which must match the dev
      // server's actual port above, not whatever BETTER_AUTH_URL is set to for local dev.
      BETTER_AUTH_URL: baseURL,
    },
  },
});
