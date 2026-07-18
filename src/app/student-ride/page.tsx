"use client";

import dynamic from 'next/dynamic';
import { AppHeader } from '@/components/layout/header';

const RideBooking = dynamic(
  () => import('@/components/RideBooking').then((module) => module.RideBooking),
  {
    loading: () => (
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="h-80 rounded-3xl bg-muted animate-pulse" />
      </div>
    ),
    ssr: false,
  }
);

export default function StudentRidePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-card">
      <AppHeader />
      <RideBooking rideType="Student" />
    </div>
  );
}
