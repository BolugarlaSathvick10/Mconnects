import { cookies } from 'next/headers';
import { randomUUID } from 'crypto';
import { getDb, initDatabase } from './db';
import { sessionCookieName, sessionCookieOptions, type AuthRole } from './schema';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: AuthRole;
  phone: string | null;
  rollNumber: string | null;
  createdAt: string;
}

export function toPublicUser(row: any): AuthUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    phone: row.phone ?? null,
    rollNumber: row.roll_number ?? null,
    createdAt: row.created_at,
  };
}

export async function createSession(userId: string) {
  const token = randomUUID();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);

  await initDatabase();
  const sql = getDb();

  await sql`
    INSERT INTO sessions (id, user_id, token, expires_at)
    VALUES (${randomUUID()}, ${userId}, ${token}, ${expiresAt})
  `;

  return { token, expiresAt };
}

export async function setSessionCookie(token: string, expiresAt: Date) {
  const store = await cookies();
  store.set(sessionCookieName, token, sessionCookieOptions(expiresAt));
}

export async function clearSessionCookie() {
  const store = await cookies();
  const token = store.get(sessionCookieName)?.value;

  if (token) {
    await initDatabase();
    const sql = getDb();
    await sql`DELETE FROM sessions WHERE token = ${token}`;
  }

  store.delete(sessionCookieName);
}

export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(sessionCookieName)?.value;

  if (!token) {
    return null;
  }

  await initDatabase();
  const sql = getDb();

  const rows = await sql`
    SELECT u.id, u.name, u.email, u.role, u.phone, u.roll_number, u.created_at
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ${token} AND s.expires_at > NOW()
    LIMIT 1
  `;

  if (!rows.length) {
    return null;
  }

  return toPublicUser(rows[0]);
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error('UNAUTHENTICATED');
  }

  return user;
}

export function isAuthRole(value: string): value is AuthRole {
  return value === 'student' || value === 'driver' || value === 'admin' || value === 'support';
}