import { closeDb, getSql } from "./client";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to reset the database in production.");
  process.exit(1);
}

const sql = getSql();
await sql.unsafe(`drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;`);
console.log("Database schema dropped and recreated.");
await closeDb();
