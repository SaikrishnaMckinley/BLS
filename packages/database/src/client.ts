import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;

const DEFAULT_URL = "postgres://blsa:blsa_local_dev@localhost:5432/blsa_platform";

type Cached = { sql: postgres.Sql; db: Database };
const globalForDb = globalThis as unknown as { __blsaDb?: Cached };

/**
 * Lazily creates one connection pool per process. Cached on globalThis so that
 * Next.js hot reloads in development do not exhaust Postgres connections.
 */
function connectionUrl() {
  return process.env.DATABASE_URL ?? DEFAULT_URL;
}

/** Neon pooler URLs must not use prepared statements (see Neon + postgres.js docs). */
export function isNeonPoolerUrl(url: string) {
  return url.includes("-pooler.") || url.includes("pgbouncer=true");
}

export function getDb(): Database {
  if (!globalForDb.__blsaDb) {
    const url = connectionUrl();
    const pooled = isNeonPoolerUrl(url);
    const sql = postgres(url, {
      max: Number(process.env.DATABASE_POOL_MAX ?? (pooled ? 5 : 10)),
      idle_timeout: 20,
      connect_timeout: 10,
      prepare: pooled ? false : true,
      onnotice: () => {},
    });
    globalForDb.__blsaDb = { sql, db: drizzle(sql, { schema, casing: "snake_case" }) };
  }
  return globalForDb.__blsaDb.db;
}

export function getSql(): postgres.Sql {
  getDb();
  return globalForDb.__blsaDb!.sql;
}

export async function closeDb(): Promise<void> {
  if (globalForDb.__blsaDb) {
    await globalForDb.__blsaDb.sql.end({ timeout: 5 });
    globalForDb.__blsaDb = undefined;
  }
}
