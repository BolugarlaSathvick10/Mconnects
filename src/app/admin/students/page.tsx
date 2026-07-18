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
  Trash2,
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

const students = [
  {
    name: 'Ravi Kumar',
    rollNumber: '21B91A0501',
    phone: '+91 9876543210',
    gender: 'Male',
    status: 'Active',
  },
  {
    name: 'Priya Sharma',
    rollNumber: '21B91A0502',
    phone: '+91 9876543211',
    gender: 'Female',
    status: 'Active',
  },
  {
    name: 'Amit Patel',
    rollNumber: '21B91A0503',
    phone: '+91 9876543212',
    gender: 'Male',
    status: 'Suspended',
  },
  {
    name: 'Sneha Reddy',
    rollNumber: '21B91A0504',
    phone: '+91 9876543213',
    gender: 'Female',
    status: 'Active',
  },
  {
    name: 'Vijay Singh',
    rollNumber: '21B91A0505',
    phone: '+91 9876543214',
    gender: 'Male',
    status: 'Active',
  },
];

function MainContent() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10">
        <Card>
          <CardHeader>
            <CardTitle>Manage Students</CardTitle>
            <CardDescription>
              A list of all student users in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Roll Number</TableHead>
                  <TableHead>Phone Number</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.rollNumber}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.rollNumber}</TableCell>
                    <TableCell>{student.phone}</TableCell>
                    <TableCell>{student.gender}</TableCell>
                    <TableCell>
                       <Badge
                        variant={
                          student.status === 'Active'
                            ? 'default'
                            : 'destructive'
                        }
                        className={
                          student.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }
                      >
                        {student.status}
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
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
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

export default function AdminStudentsPage() {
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
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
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
