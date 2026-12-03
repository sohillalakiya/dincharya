import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../env";
import * as schema from "./schema";

export function createDb(url: string) {
  return drizzle(new Pool({ connectionString: url }), { schema });
}

export const db = createDb(env.DATABASE_URL);
