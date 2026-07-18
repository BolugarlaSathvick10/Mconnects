'use client';

import { AppHeader } from '@/components/layout/header';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Bus,
  Car,
  LayoutDashboard,
  History,
  Contact,
  BadgePercent,
  Settings,
  LogOut,
  Moon,
  Sun,
  User,
  Menu,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';

const rideHistory = [
  {
    id: 'RIDE-001',
    type: 'Auto',
    date: '2024-07-28',
    from: 'MBU Campus',
    to: 'Tirupati Bus Stand',
    fare: '₹45.00',
    status: 'Completed',
  },
  {
    id: 'RIDE-002',
    type: 'Bus',
    date: '2024-07-27',
    from: 'Tirupati',
    to: 'MBU Campus',
    fare: '₹15.00',
    status: 'Completed',
  },
  {
    id: 'RIDE-003',
    type: 'Auto',
    date: '2024-07-26',
    from: 'MBU Campus',
    to: 'Railway Station',
    fare: '₹60.00',
    status: 'Completed',
  },
  {
    id: 'RIDE-004',
    type: 'Auto',
    date: '2024-07-29',
    from: 'MBU Campus',
    to: 'Tirupati Bus Stand',
    fare: '₹45.00',
    status: 'Upcoming',
  },
];

function MainContent() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10">
        <Card>
          <CardHeader>
            <CardTitle>Ride History</CardTitle>
            <CardDescription>
              A record of all your past and upcoming rides.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Fare</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rideHistory.map((ride) => (
                  <TableRow key={ride.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {ride.type === 'Auto' ? (
                          <Car className="h-5 w-5 text-primary" />
                        ) : (
                          <Bus className="h-5 w-5 text-primary" />
                        )}
                        <span>{ride.type}</span>
                      </div>
                    </TableCell>
                    <TableCell>{ride.date}</TableCell>
                    <TableCell>{ride.from}</TableCell>
                    <TableCell>{ride.to}</TableCell>
                    <TableCell>{ride.fare}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          ride.status === 'Completed'
                            ? 'default'
                            : 'secondary'
                        }
                        className={
                          ride.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }
                      >
                        {ride.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/track/${ride.id}`}>
                          {ride.status === 'Upcoming'
                            ? 'Track'
                            : 'View Details'}
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function RideHistoryPage() {
  const router = useRouter();

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="offcanvas">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <User className="h-6 w-6 text-primary" />
            <div className="flex flex-col">
              <span className="font-bold text-lg">Student User</span>
              <span className="text-sm text-muted-foreground">student@mbu.com</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/dashboard">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
                <Link href="/ride-history">
                  <History />
                  <span>Ride History</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/contact">
                  <Contact />
                  <span>Contact</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/offers">
                  <BadgePercent />
                  <span>Offers</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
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
