'use client';

import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import { AppHeader } from '@/components/layout/header';

const TrackingMap = dynamic(() => import('@/components/TrackingMap'), {
  loading: () => <div className="h-[400px] rounded-2xl bg-muted animate-pulse" />,
  ssr: false,
});

export default function TrackPage() {
  const searchParams = useSearchParams();

  const pickupLat = parseFloat(searchParams.get('pickupLat') || '0');
  const pickupLon = parseFloat(searchParams.get('pickupLon') || '0');
  const dropLat = parseFloat(searchParams.get('dropLat') || '0');
  const dropLon = parseFloat(searchParams.get('dropLon') || '0');
  const rideType = searchParams.get('rideType') as 'Auto' | 'Student' | null;

  const pickup = { lat: pickupLat, lon: pickupLon };
  const drop = { lat: dropLat, lon: dropLon };

  return (
    <div>
      <AppHeader />
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Tracking Your Ride</h1>
        {rideType && <TrackingMap pickup={pickup} drop={drop} rideType={rideType} />}
      </div>
    </div>
  );
}
