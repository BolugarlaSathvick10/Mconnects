import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { z } from 'zod';
import { getDb, initDatabase } from '@/lib/db';
import { hashPassword } from '@/lib/password';
import { createSession, isAuthRole, setSessionCookie, toPublicUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const signupSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(6),
  role: z.string().trim(),
  phone: z.string().trim().optional().or(z.literal('')),
  rollNumber: z.string().trim().optional().or(z.literal('')),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = signupSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid signup payload.' }, { status: 400 });
  }

  if (!isAuthRole(parsed.data.role)) {
    return NextResponse.json({ error: 'Invalid role.' }, { status: 400 });
  }

  await initDatabase();
  const sql = getDb();
  const existingUser = await sql`SELECT id FROM users WHERE email = ${parsed.data.email} LIMIT 1`;

  if (existingUser.length > 0) {
    return NextResponse.json({ error: 'User already exists.' }, { status: 409 });
  }

  const userId = randomUUID();
  const passwordHash = hashPassword(parsed.data.password);

  await sql`
    INSERT INTO users (id, name, email, password_hash, role, phone, roll_number)
    VALUES (
      ${userId},
      ${parsed.data.name},
      ${parsed.data.email},
      ${passwordHash},
      ${parsed.data.role},
      ${parsed.data.phone || null},
      ${parsed.data.rollNumber || null}
    )
  `;

  const session = await createSession(userId);
  await setSessionCookie(session.token, session.expiresAt);

  const user = {
    id: userId,
    name: parsed.data.name,
    email: parsed.data.email,
    role: parsed.data.role,
    phone: parsed.data.phone || null,
    rollNumber: parsed.data.rollNumber || null,
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json({ user }, { status: 201 });
}