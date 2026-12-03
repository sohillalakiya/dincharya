import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { defineConfig } from "vitest/config";

const root = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.join(root, ".env.local") });

export default defineConfig({
  resolve: {
    alias: {
      "@": path.join(root, "src"),
    },
  },
  test: {
    projects: [
      {
        resolve: {
          alias: {
            "@": path.join(root, "src"),
          },
        },
        test: {
          name: "unit",
          include: ["tests/unit/**/*.test.ts"],
          env: {
            DATABASE_URL: "postgres://localhost:5432/dinacharya_test",
            BETTER_AUTH_SECRET: "test-secret-aaaaaaaaaaaaaaaaaaaaaaaaaaaa",
            BETTER_AUTH_URL: "http://localhost:3000",
            CRON_SECRET: "test-cron-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
          },
        },
      },
      {
        resolve: {
          alias: {
            "@": path.join(root, "src"),
          },
        },
        test: {
          name: "integration",
          include: ["tests/integration/**/*.test.ts"],
          fileParallelism: false,
          globalSetup: [path.join(root, "tests/global-setup.ts")],
          env: {
            DATABASE_URL: process.env.TEST_DATABASE_URL,
          },
        },
      },
    ],
  },
});
