import path from "node:path";
import { fileURLToPath } from "node:url";

import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

import * as schema from "./schema";
import { isNeonPoolerUrl } from "./client";

const migrationsFolder = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../migrations");

/** Prefer Neon *direct* connection for DDL; fall back to DATABASE_URL. */
const url =
  process.env.DATABASE_URL_MIGRATE ??
  process.env.DATABASE_URL ??
  "postgres://blsa:blsa_local_dev@localhost:5432/blsa_platform";

const pooled = isNeonPoolerUrl(url);
const sql = postgres(url, { max: 1, prepare: !pooled });
const db = drizzle(sql, { schema, casing: "snake_case" });

console.log("Applying migrations from", migrationsFolder);
await migrate(db, { migrationsFolder });
console.log("Migrations applied.");
await sql.end({ timeout: 5 });
