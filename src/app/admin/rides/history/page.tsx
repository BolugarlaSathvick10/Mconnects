'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Users,
  Car,
  Bus,
  Settings,
  LogOut,
  Shield,
  LayoutDashboard,
  MoreHorizontal,
  FileText,
  History,
  Activity,
  BarChart3,
  MessageSquareWarning,
  Siren,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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

const allRides = [
  {
    id: 'RIDE-001',
    user: 'Ravi Kumar',
    driver: 'Ramesh Kumar',
    type: 'Auto',
    date: '2024-07-28',
    from: 'MBU Campus',
    to: 'Tirupati Bus Stand',
    fare: '₹45.00',
    status: 'Completed',
  },
  {
    id: 'RIDE-002',
    user: 'Priya Sharma',
    driver: 'APSRTC',
    type: 'Bus',
    date: '2024-07-27',
    from: 'Tirupati',
    to: 'MBU Campus',
    fare: '₹15.00',
    status: 'Completed',
  },
  {
    id: 'RIDE-003',
    user: 'Amit Patel',
    driver: 'Suresh Singh',
    type: 'Auto',
    date: '2024-07-26',
    from: 'MBU Campus',
    to: 'Railway Station',
    fare: '₹60.00',
    status: 'Completed',
  },
  {
    id: 'RIDE-004',
    user: 'Priya Sharma',
    driver: 'Ramesh Kumar',
    type: 'Auto',
    date: '2024-07-29',
    from: 'MBU Campus',
    to: 'Tirupati Bus Stand',
    fare: '₹45.00',
    status: 'Cancelled',
  },
];

function MainContent() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10">
        <Card>
          <CardHeader>
            <CardTitle>All Rides History</CardTitle>
            <CardDescription>
              A complete record of all rides in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ride ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Fare</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allRides.map((ride) => (
                  <TableRow key={ride.id}>
                    <TableCell className="font-medium">{ride.id}</TableCell>
                    <TableCell>{ride.user}</TableCell>
                    <TableCell>{ride.driver}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {ride.type === 'Auto' ? (
                          <Car className="h-5 w-5 text-primary" />
                        ) : ride.type === 'Bus' ? (
                          <Bus className="h-5 w-5 text-primary" />
                        ) : (
                          <Users className="h-5 w-5 text-primary" />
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
                            : 'destructive'
                        }
                        className={
                          ride.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }
                      >
                        {ride.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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

export default function AdminAllRidesPage() {
  const router = useRouter();

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="offcanvas">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="font-bold text-lg">Admin</span>
              <span className="text-sm text-muted-foreground">admin@mbu.com</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/dashboard">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/students">
                  <Users />
                  <span>Students</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/drivers">
                  <Car />
                  <span>Drivers</span>
                </Link>
              </Button>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/student-drivers">
                  <Users />
                  <span>Student Drivers</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
                <Link href="/admin/rides/history">
                  <History />
                  <span>All Rides</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/rides/active">
                  <Activity />
                  <span>Active Rides</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/analytics">
                  <BarChart3 />
                  <span>Analytics</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/complaints">
                  <MessageSquareWarning />
                  <span>Complaints</span>
                </Link>
              </Button>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/admin/sos">
                  <Siren />
                  <span>SOS Alerts</span>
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
