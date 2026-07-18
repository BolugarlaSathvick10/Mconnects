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

  const [usersCount] = await sql`SELECT COUNT(*)::int AS count FROM users`;
  const [bookingsCount] = await sql`SELECT COUNT(*)::int AS count FROM bookings`;
  const [openComplaints] = await sql`SELECT COUNT(*)::int AS count FROM complaints WHERE status IN ('open', 'in_review')`;
  const [openSos] = await sql`SELECT COUNT(*)::int AS count FROM sos_requests WHERE status IN ('open', 'acknowledged')`;

  return NextResponse.json({
    metrics: {
      users: usersCount.count,
      bookings: bookingsCount.count,
      openComplaints: openComplaints.count,
      openSos: openSos.count,
    },
  });
}