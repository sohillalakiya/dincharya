import { defineConfig, devices } from "@playwright/test";

/**
 * `pnpm test:smoke`: the read-only production smoke test against `BASE_URL` (the live app). No web
 * server, no global setup and no database: it must never reset or seed the pilot database.
 */
const baseURL = process.env.BASE_URL;
if (!baseURL) {
  throw new Error("Set BASE_URL to the app's URL, for example BASE_URL=https://<app>.vercel.app pnpm test:smoke");
}

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "smoke-prod.spec.ts",
  workers: 1,
  retries: 1,
  use: {
    baseURL,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
