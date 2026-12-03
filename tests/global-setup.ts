import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";

const root = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.join(root, "..", ".env.local") });

export default async function setup() {
  const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  const db = drizzle(pool);
  await migrate(db, { migrationsFolder: path.join(root, "..", "drizzle") });
  await pool.end();
}
