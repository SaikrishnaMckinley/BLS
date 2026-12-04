import { getSql } from "./client";

export type DatabaseHealth = {
  ok: boolean;
  latencyMs: number;
  version?: string;
  migrations?: number;
  error?: string;
};

export async function checkDatabaseHealth(): Promise<DatabaseHealth> {
  const started = performance.now();
  try {
    const sql = getSql();
    const [row] = await sql<{ version: string }[]>`select current_setting('server_version') as version`;
    const [mig] = await sql<{ count: number }[]>`
      select count(*)::int as count from drizzle.__drizzle_migrations
    `.catch(() => [{ count: 0 }]);
    return {
      ok: true,
      latencyMs: Math.round(performance.now() - started),
      version: row?.version,
      migrations: mig?.count ?? 0,
    };
  } catch (error) {
    return {
      ok: false,
      latencyMs: Math.round(performance.now() - started),
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
