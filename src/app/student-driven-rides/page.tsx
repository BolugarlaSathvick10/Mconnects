
import { RideBooking } from '@/components/RideBooking';
import { AppHeader } from '@/components/layout/header';

export default function StudentDrivenRidesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-card">
      <AppHeader />
      <RideBooking rideType="Student" />
    </div>
  );
}
