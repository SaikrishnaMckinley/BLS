import { closeDb } from "./client";
import { checkDatabaseHealth } from "./health";

const health = await checkDatabaseHealth();
console.log(JSON.stringify(health, null, 2));
await closeDb();
process.exit(health.ok ? 0 : 1);
