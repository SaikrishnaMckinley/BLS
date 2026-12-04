#!/usr/bin/env node
/**
 * Ensures local Postgres is reachable before `next dev`.
 * Tries `docker compose up` when the health check fails.
 */
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function run(cmd, args, { silent = false } = {}) {
  return spawnSync(cmd, args, {
    cwd: root,
    stdio: silent ? "pipe" : "inherit",
    encoding: "utf8",
  });
}

let health = run("pnpm", ["--filter", "@blsa/database", "db:health"], { silent: true });
if (health.status === 0) {
  process.exit(0);
}

console.log("\nPostgreSQL is not reachable. Starting Docker Compose (blsa-postgres)…\n");

const docker = run("docker", ["compose", "up", "-d", "--wait", "postgres"]);
if (docker.status !== 0) {
  console.error(`
Could not connect to PostgreSQL on localhost:5432.

1. Install and open Docker Desktop.
2. From the repo root run:  pnpm setup
3. Start the app:            pnpm dev   (from repo root — loads .env automatically)

If you use npm run dev inside apps/web, Docker and migrations must still be running first.
`);
  process.exit(1);
}

health = run("pnpm", ["--filter", "@blsa/database", "db:health"]);
if (health.status !== 0) {
  console.error("\nPostgres is up but the app database failed the health check. Try: pnpm db:migrate && pnpm db:seed\n");
}
process.exit(health.status ?? 1);