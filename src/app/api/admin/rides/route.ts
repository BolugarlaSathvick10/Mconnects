import { NextResponse } from 'next/server';
import { getDb, initDatabase } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (user.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  await initDatabase();
  const sql = getDb();
  const rides = await sql`
    SELECT r.*, b.pickup_name, b.drop_name, u.name AS driver_name
    FROM rides r
    LEFT JOIN bookings b ON b.id = r.booking_id
    LEFT JOIN users u ON u.id = r.driver_id
    ORDER BY r.created_at DESC
  `;

  return NextResponse.json({ rides });
}