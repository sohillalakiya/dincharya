import path from "node:path";
import { config } from "dotenv";

config({ path: path.join(__dirname, "..", "..", ".env.local") });

export default async function globalSetup() {
  const { resetDb } = await import("../helpers/db");
  await resetDb();
}
