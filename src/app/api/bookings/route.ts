import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { z } from 'zod';
import { getDb, initDatabase } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const bookingSchema = z.object({
  rideType: z.enum(['auto', 'student']),
  pickupName: z.string().trim().min(2),
  dropName: z.string().trim().min(2),
  pickupLat: z.number().nullable().optional(),
  pickupLng: z.number().nullable().optional(),
  dropLat: z.number().nullable().optional(),
  dropLng: z.number().nullable().optional(),
  seats: z.number().int().min(1).max(4).default(1),
  fare: z.number().nullable().optional(),
});

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await initDatabase();
  const sql = getDb();

  const rows = user.role === 'admin'
    ? await sql`
        SELECT b.*, u.name AS user_name, u.email AS user_email
        FROM bookings b
        JOIN users u ON u.id = b.user_id
        ORDER BY b.created_at DESC
      `
    : await sql`
        SELECT b.*, u.name AS user_name, u.email AS user_email
        FROM bookings b
        JOIN users u ON u.id = b.user_id
        WHERE b.user_id = ${user.id}
        ORDER BY b.created_at DESC
      `;

  return NextResponse.json({ bookings: rows });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid booking payload.' }, { status: 400 });
  }

  await initDatabase();
  const sql = getDb();
  const bookingId = randomUUID();

  await sql`
    INSERT INTO bookings (
      id, user_id, ride_type, pickup_name, drop_name,
      pickup_lat, pickup_lng, drop_lat, drop_lng, seats, fare, status
    ) VALUES (
      ${bookingId},
      ${user.id},
      ${parsed.data.rideType},
      ${parsed.data.pickupName},
      ${parsed.data.dropName},
      ${parsed.data.pickupLat ?? null},
      ${parsed.data.pickupLng ?? null},
      ${parsed.data.dropLat ?? null},
      ${parsed.data.dropLng ?? null},
      ${parsed.data.seats},
      ${parsed.data.fare ?? null},
      'requested'
    )
  `;

  return NextResponse.json({
    booking: {
      id: bookingId,
      userId: user.id,
      ...parsed.data,
      status: 'requested',
      createdAt: new Date().toISOString(),
    },
  }, { status: 201 });
}