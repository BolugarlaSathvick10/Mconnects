import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDb, initDatabase } from '@/lib/db';
import { verifyPassword } from '@/lib/password';
import { createSession, isAuthRole, setSessionCookie, toPublicUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
  role: z.string().trim().optional(),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid login payload.' }, { status: 400 });
  }

  await initDatabase();
  const sql = getDb();

  const rows = await sql`
    SELECT id, name, email, password_hash, role, phone, roll_number, created_at
    FROM users
    WHERE email = ${parsed.data.email}
    LIMIT 1
  `;

  const user = rows[0];

  if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  if (parsed.data.role && isAuthRole(parsed.data.role) && parsed.data.role !== user.role) {
    return NextResponse.json({ error: 'Role does not match this account.' }, { status: 403 });
  }

  const session = await createSession(user.id);
  await setSessionCookie(session.token, session.expiresAt);

  return NextResponse.json({ user: toPublicUser(user) });
}