'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Car,
  LogOut,
  User,
  LayoutDashboard,
  History,
  Activity,
  DollarSign,
  Star,
  Bell,
  CheckCircle2,
  XCircle,
  Phone,
  BarChart3,
} from 'lucide-react';
import {
    Bar,
    BarChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
  } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppHeader } from '@/components/layout/header';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';


const initialRideRequests = [
  {
    id: 'REQ-001',
    user: 'Ravi Kumar',
    from: 'MBU Campus',
    to: 'Tirupati Bus Stand',
    fare: '₹45',
    status: 'pending',
  },
  {
    id: 'REQ-002',
    user: 'Sneha Reddy',
    from: 'MBU Main Gate',
    to: 'Railway Station',
    fare: '₹60',
    status: 'pending',
  },
];

type RideRequest = typeof initialRideRequests[0];

const weeklyEarningsData = [
    { day: 'Mon', earnings: 360 },
    { day: 'Tue', earnings: 430 },
    { day: 'Wed', earnings: 300 },
    { day: 'Thu', earnings: 500 },
    { day: 'Fri', earnings: 600 },
    { day: 'Sat', earnings: 560 },
    { day: 'Sun', earnings: 380 },
  ];

function MainContent() {
  const { toast } = useToast();
  const [rideRequests, setRideRequests] = useState<RideRequest[]>(initialRideRequests);
  const [hasActiveRide, setHasActiveRide] = useState(false);

  const handleAccept = (id: string) => {
    if (hasActiveRide) {
      toast({
        variant: 'destructive',
        title: 'Cannot Accept Ride',
        description: 'You must complete your active ride before accepting a new one.',
      });
      return;
    }
    
    const acceptedRide = rideRequests.find(req => req.id === id);
    if (!acceptedRide) return;

    setRideRequests([{...acceptedRide, status: 'accepted'}]);
    setHasActiveRide(true);
    toast({
      title: 'Ride Accepted!',
      description: 'The user has been notified. Other requests have been cleared.',
    });
  };

  const handleDecline = (id: string) => {
    setRideRequests(prev => prev.filter(req => req.id !== id));
     toast({
      title: 'Ride Declined',
      description: 'The request has been removed.',
      variant: 'destructive'
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10 space-y-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹2,730</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Rides</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{hasActiveRide ? 1 : 0}</div>
              <p className="text-xs text-muted-foreground">
                {hasActiveRide ? "Currently on a trip" : "No active rides"}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rides Today</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from yesterday
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.8</div>
              <p className="text-xs text-muted-foreground">
                Based on 150+ reviews
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" /> Weekly Earnings
                </CardTitle>
                <CardDescription>
                    Your earnings for the last 7 days.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyEarningsData}>
                    <XAxis
                        dataKey="day"
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `₹${value}`}
                    />
                    <Tooltip
                        cursor={{ fill: 'hsla(var(--primary), 0.1)' }}
                        contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                        }}
                    />
                    <Bar dataKey="earnings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" /> New Ride Requests
            </CardTitle>
            <CardDescription>
              Accept or decline incoming ride requests from students.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {rideRequests.length > 0 ? rideRequests.map((request) => (
              <div key={request.id} className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-lg border p-4">
                <div>
                  <p className="font-semibold">{request.user}</p>
                  <p className="text-sm text-muted-foreground">
                    From: {request.from} <br />
                    To: {request.to}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="text-lg font-bold text-primary">{request.fare}</div>
                   {request.status === 'pending' ? (
                      <div className="flex gap-2">
                        <Button variant="outline" size="icon" className="border-green-500 text-green-500 hover:bg-green-50 hover:text-green-600" onClick={() => handleAccept(request.id)}>
                          <CheckCircle2 className="h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="icon" className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600" onClick={() => handleDecline(request.id)}>
                          <XCircle className="h-5 w-5" />
                        </Button>
                      </div>
                   ) : (
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">Ride Accepted</Badge>
                      <Button asChild variant="outline" size="icon" className="border-blue-500 text-blue-500 hover:bg-blue-50 hover:text-blue-600">
                        <a href="tel:0000000000">
                           <Phone className="h-5 w-5" />
                        </a>
                      </Button>
                    </div>
                   )}
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-muted-foreground">
                <Bell className="mx-auto h-10 w-10 mb-2" />
                <p>No new ride requests at the moment.</p>
              </div>
            )}
            {hasActiveRide && rideRequests.length > 0 && (
                <p className='text-center text-sm text-muted-foreground'>Finish your current ride to accept new requests.</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function DriverDashboardPage() {
  const router = useRouter();

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="offcanvas">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Car className="h-6 w-6 text-primary" />
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="font-bold text-lg">Auto Driver</span>
              <span className="text-sm text-muted-foreground">driver@mbu.com</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
                <Link href="/driver/dashboard">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/driver/ride-history">
                  <History />
                  <span>Ride History</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/driver/profile">
                  <User />
                  <span>Profile</span>
                </Link>
              </Button>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Button variant="ghost" className="w-full justify-start" onClick={() => router.push('/dashboard')}>
                <LogOut />
                <span className="group-data-[collapsible=icon]:hidden">Logout</span>
              </Button>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <MainContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
