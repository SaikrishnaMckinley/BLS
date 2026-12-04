import "server-only";

import { getDb, schema, verifyPassword } from "@blsa/database";
import { eq, sql } from "drizzle-orm";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "blsa_admin_session";
const TTL = "12h";

export type AdminSession = {
  sub: string;
  email: string;
  name: string;
  role: string;
};

function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("ADMIN_SESSION_SECRET must be set to 32+ characters");
  return new TextEncoder().encode(value);
}

export async function createAdminSession(admin: AdminSession) {
  const token = await new SignJWT({ email: admin.email, name: admin.name, role: admin.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(admin.sub)
    .setIssuedAt()
    .setExpirationTime(TTL)
    .sign(secret());

  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function destroyAdminSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (!payload.sub || typeof payload.email !== "string") return null;
    return {
      sub: payload.sub,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : "Administrator",
      role: typeof payload.role === "string" ? payload.role : "editor",
    };
  } catch {
    return null;
  }
}

export async function authenticateAdmin(email: string, password: string): Promise<AdminSession | null> {
  const normalized = email.trim().toLowerCase();
  const [row] = await getDb()
    .select()
    .from(schema.adminUsers)
    .where(eq(sql`lower(${schema.adminUsers.email})`, normalized))
    .limit(1);
  if (!row || row.deletedAt) return null;
  const ok = await verifyPassword(password, row.passwordHash);
  if (!ok) return null;

  await getDb()
    .update(schema.adminUsers)
    .set({ lastLoginAt: new Date() })
    .where(eq(schema.adminUsers.id, row.id));

  return { sub: row.id, email: row.email, name: row.name, role: row.role };
}
