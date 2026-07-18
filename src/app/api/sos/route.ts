import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { z } from 'zod';
import { getDb, initDatabase } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const sosSchema = z.object({
  reason: z.string().trim().min(3),
  locationText: z.string().trim().min(3),
  latitude: z.number().nullable().optional(),
  longitude: z.number().nullable().optional(),
});

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = sosSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid SOS payload.' }, { status: 400 });
  }

  await initDatabase();
  const sql = getDb();
  const sosId = randomUUID();

  await sql`
    INSERT INTO sos_requests (id, user_id, reason, location_text, latitude, longitude, status)
    VALUES (
      ${sosId},
      ${user.id},
      ${parsed.data.reason},
      ${parsed.data.locationText},
      ${parsed.data.latitude ?? null},
      ${parsed.data.longitude ?? null},
      'open'
    )
  `;

  return NextResponse.json({
    sosRequest: {
      id: sosId,
      userId: user.id,
      ...parsed.data,
      status: 'open',
      createdAt: new Date().toISOString(),
    },
  }, { status: 201 });
}