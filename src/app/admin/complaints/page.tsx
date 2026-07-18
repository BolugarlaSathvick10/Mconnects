'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Users,
  Car,
  Settings,
  LogOut,
  Shield,
  LayoutDashboard,
  MoreHorizontal,
  FilePenLine,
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

const complaints = [
  {
    id: 'COMP-001',
    user: 'Ravi Kumar',
    driver: 'Suresh Singh',
    rideId: 'RIDE-003',
    complaint: 'Driver was rude and demanded extra money.',
    date: '2024-07-26',
    status: 'Completed',
  },
  {
    id: 'COMP-002',
    user: 'Sneha Reddy',
    driver: 'Ramesh Kumar',
    rideId: 'RIDE-001',
    complaint: 'The driver took a longer route than necessary.',
    date: '2024-07-28',
    status: 'Completed',
  },
  {
    id: 'COMP-003',
    user: 'Amit Patel',
    driver: 'Anil Yadav',
    rideId: 'N/A',
    complaint: 'Driver cancelled the ride last minute.',
    date: '2024-07-29',
    status: 'Completed',
  },
];


function MainContent() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10">
        <Card>
          <CardHeader>
            <CardTitle>Manage Complaints</CardTitle>
            <CardDescription>
              A list of all user-submitted complaints.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Complaint ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Ride ID</TableHead>
                  <TableHead>Complaint</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complaints.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.id}</TableCell>
                    <TableCell>{c.user}</TableCell>
                    <TableCell>{c.driver}</TableCell>
                    <TableCell>{c.rideId}</TableCell>
                    <TableCell className="max-w-xs truncate">{c.complaint}</TableCell>
                    <TableCell>{c.date}</TableCell>
                    <TableCell>
                       <Badge
                        variant={
                          c.status === 'Completed'
                            ? 'default'
                            : 'destructive'
                        }
                        className={
                          c.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }
                      >
                        {c.status}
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
                            <FilePenLine className="mr-2 h-4 w-4" />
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

export default function AdminComplaintsPage() {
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
              <Button asChild variant="ghost" className="w-full justify-start">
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
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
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
