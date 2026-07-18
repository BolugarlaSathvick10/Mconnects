import { NextRequest, NextResponse } from 'next/server';
import { getDb, initDatabase } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  await initDatabase();
  const sql = getDb();

  const rows = await sql`
    SELECT b.*, u.name AS user_name, u.email AS user_email
    FROM bookings b
    JOIN users u ON u.id = b.user_id
    WHERE b.id = ${id}
    LIMIT 1
  `;

  if (!rows.length) {
    return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
  }

  const booking = rows[0];

  if (user.role !== 'admin' && booking.user_id !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json({ booking });
}