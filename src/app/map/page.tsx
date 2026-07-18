"use client";

import dynamic from 'next/dynamic';

const Map = dynamic(() => import('@/components/map'), {
    loading: () => <div className="min-h-screen bg-muted animate-pulse" />,
    ssr: false,
});

export default function MapPage() {
    return <Map />;
}
