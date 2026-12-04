export { closeDb, getDb, getSql, type Database } from "./client";
export { checkDatabaseHealth, type DatabaseHealth } from "./health";
export * as schema from "./schema";
export * from "./references";
export { hashPassword, verifyPassword } from "./password";
