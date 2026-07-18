
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  MapPin,
  Users,
  Car,
  Star,
  ChevronLeft,
  Loader2,
  Clock,
  X,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import LocationSearchInput from '@/components/LocationSearchInput';
import { haversineDistance } from '@/lib/utils'; // Assuming haversine is in utils
import { readAuthSession } from '@/lib/auth-session';

const driverImage = PlaceHolderImages.find(
  (img) => img.id === 'driver-avatar-1'
);

const availableDrivers = [
  {
    id: 1,
    name: 'Ramesh Kumar',
    rating: 4.8,
    mobile: '+91 98765 43210',
    baseFare: 45,
    eta: '~5 mins',
    avatarId: 'driver-avatar-1',
  },
  {
    id: 2,
    name: 'Suresh Singh',
    rating: 4.9,
    mobile: '+91 98765 43211',
    baseFare: 45,
    eta: '~7 mins',
    avatarId: 'driver-avatar-2',
  },
];

interface RideBookingProps {
  rideType: 'Auto' | 'Student';
}

export function RideBooking({ rideType }: RideBookingProps) {
  const pathname = usePathname();
  const [isBooked, setIsBooked] = useState(false);
  const [isFindingRide, setIsFindingRide] = useState(false);
  const [isShowingDrivers, setIsShowingDrivers] = useState(false);
  const [requiresLogin, setRequiresLogin] = useState(false);
  const [seats, setSeats] = useState(1);
  const [pickupCoords, setPickupCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [dropCoords, setDropCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [pickupName, setPickupName] = useState<string | null>(null);
  const [dropName, setDropName] = useState<string | null>(null);
  const [distance, setDistance] = useState<number | null>(null);

  const handleShowDrivers = (e: React.FormEvent) => {
    e.preventDefault();

    if (!readAuthSession()) {
      setRequiresLogin(true);
      return;
    }

    setRequiresLogin(false);
    setIsShowingDrivers(true);
  };

  const handleBooking = () => {
    setIsShowingDrivers(false);
    setIsFindingRide(true);
    setTimeout(() => {
      setIsFindingRide(false);
      setIsBooked(true);
    }, 3000);
  };

  const handleCancelFinding = () => {
    setIsFindingRide(false);
    setIsShowingDrivers(true);
  };

  const resetBooking = () => {
    setIsBooked(false);
    setIsShowingDrivers(false);
    setRequiresLogin(false);
    setPickupCoords(null);
    setDropCoords(null);
    setPickupName(null);
    setDropName(null);
    setDistance(null);
  };

  useEffect(() => {
    if (pickupCoords && dropCoords) {
      const dist = haversineDistance(pickupCoords, dropCoords);
      setDistance(dist);
    }
  }, [pickupCoords, dropCoords]);

  const authLinks = [
    { href: `/login?next=${encodeURIComponent(pathname)}`, label: 'Login' },
    { href: `/signup?next=${encodeURIComponent(pathname)}`, label: 'Sign Up' },
  ];

  const renderAuthPrompt = () => (
    <Card className="w-full border-primary/20 shadow-lg animate-in fade-in-50 bg-card/95">
      <CardHeader className="space-y-3 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Lock className="h-7 w-7" />
        </div>
        <CardTitle className="font-headline text-3xl text-primary">Login required to book</CardTitle>
        <CardDescription>
          You can browse as a guest, but ride booking needs a saved student account.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        <p className="text-sm text-muted-foreground">
          Your pickup, drop-off, and seat selection stay on this page after you sign in.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {authLinks.map((link) => (
            <Button key={link.label} asChild className="w-full" variant={link.label === 'Sign Up' ? 'default' : 'outline'}>
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>
        <Button variant="ghost" className="w-full" onClick={() => setRequiresLogin(false)}>
          Back to booking form
        </Button>
      </CardContent>
    </Card>
  );

  const renderContent = () => {
    if (requiresLogin) {
      return renderAuthPrompt();
    }

    if (isFindingRide) {
      return (
        <Card className="w-full shadow-lg animate-in fade-in-50">
          <CardHeader className="text-center">
            <Loader2 className="mx-auto h-12 w-12 text-primary animate-spin" />
            <CardTitle className="font-headline text-3xl text-primary">Finding Your Ride...</CardTitle>
            <CardDescription>Please wait while we connect you with a nearby driver.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <Button variant="outline" onClick={handleCancelFinding} className="w-full">
              <X className="mr-2 h-4 w-4" /> Cancel Search
            </Button>
          </CardContent>
        </Card>
      );
    }

    if (isShowingDrivers) {
      return (
        <Card className="w-full shadow-lg animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-primary">Available {rideType}s</CardTitle>
            <CardDescription>Choose a driver to start your ride.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              {availableDrivers.map((driver) => (
                 <div key={driver.id} className="flex items-center gap-4 rounded-lg border p-4">
                   <div className="flex-1 text-center sm:text-left">
                     <h3 className="text-lg font-semibold">{driver.name}</h3>
                     <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-muted-foreground">
                       <Star className="w-4 h-4 fill-primary text-primary" />
                       <span>{driver.rating}</span>
                     </div>
                   </div>
                   <div className="flex flex-col items-center sm:items-end gap-2">
                     <Button onClick={handleBooking} className="w-full sm:w-auto bg-primary hover:bg-primary/90">Book Now</Button>
                   </div>
                 </div>
              ))}
            </div>
            <Button variant="outline" onClick={() => setIsShowingDrivers(false)} className="w-full">
              <ChevronLeft className="mr-2 h-4 w-4" /> Go Back
            </Button>
          </CardContent>
        </Card>
      );
    }

    if (isBooked) {
      return (
        <Card className="w-full shadow-lg animate-in fade-in-50">
          <CardHeader className="text-center">
            <Car className="mx-auto h-12 w-12 text-green-500" />
            <CardTitle className="font-headline text-3xl text-primary">Booking Confirmed!</CardTitle>
            <CardDescription>Your {rideType} is on its way.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href={`/track/123?pickupLat=${pickupCoords?.lat}&pickupLon=${pickupCoords?.lon}&dropLat=${dropCoords?.lat}&dropLon=${dropCoords?.lon}&pickupName=${encodeURIComponent(pickupName || '')}&dropName=${encodeURIComponent(dropName || '')}&rideType=${rideType}`}>
                  Track Ride
                </Link>
              </Button>
              <Button variant="outline" onClick={resetBooking} className="w-full">
                <ChevronLeft className="mr-2 h-4 w-4" /> Book Another Ride
              </Button>
            </div>
          </CardContent>
        </Card>
      );
    }

    return (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-primary">Book a {rideType} Ride</CardTitle>
          <CardDescription>
            Enter your details to find a ride quickly and easily. Booking will ask you to log in first.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleShowDrivers} className="space-y-6">
            <div className="grid gap-4">
              <LocationSearchInput 
                id="pickup" 
                label="Pickup Location" 
                onLocationSelect={(coords, name) => { setPickupCoords(coords); setPickupName(name); }}
              />
              <LocationSearchInput 
                id="dropoff" 
                label="Drop-off Location" 
                onLocationSelect={(coords, name) => { setDropCoords(coords); setDropName(name); }}
              />
              <div className="space-y-2">
                <Label htmlFor="seats">
                  <Users className="inline-block mr-2 h-4 w-4" /> Seats Wanted
                </Label>
                <Select required name="seats" defaultValue="1" onValueChange={(value) => setSeats(parseInt(value))}>
                  <SelectTrigger id="seats"><SelectValue placeholder="Select number of seats" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {distance && <div className="text-center font-bold text-lg">Distance: {distance.toFixed(2)} km</div>}
            {!pickupCoords || !dropCoords ? (
              <p className="text-center text-sm text-red-500">Please select both pickup and drop-off locations.</p>
            ) : null}
            <Button type="submit" className="w-full bg-primary text-lg py-6 hover:bg-primary/90" disabled={!pickupCoords || !dropCoords}>
              Find {rideType}s
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  };

  return (
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-12">
          {renderContent()}
        </div>
      </main>
  );
}
