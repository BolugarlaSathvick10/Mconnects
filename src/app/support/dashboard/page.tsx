'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Users,
  Car,
  History,
  LogOut,
  Headset,
  LayoutDashboard,
  MessageSquareWarning,
  Siren,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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


const supportFeatures = [
  {
    title: 'SOS Alerts',
    description: 'Review and manage all emergency SOS alerts.',
    icon: <Siren className="h-8 w-8 text-primary" />,
    cta: 'View SOS Alerts',
    href: '/support/sos',
  },
  {
    title: 'Manage Complaints',
    description: 'View and manage user complaints.',
    icon: <MessageSquareWarning className="h-8 w-8 text-primary" />,
    cta: 'View Complaints',
    href: '/support/complaints',
  },
  {
    title: 'All Rides History',
    description: 'View a complete history of all rides taken.',
    icon: <History className="h-8 w-8 text-primary" />,
    cta: 'View History',
    href: '/support/rides',
  },
  {
    title: 'Manage Students',
    description: 'View and manage student user accounts.',
    icon: <Users className="h-8 w-8 text-primary" />,
    cta: 'View Students',
    href: '/admin/students', // Re-uses admin page
  },
    {
    title: 'Manage Drivers',
    description: 'View and manage driver profiles.',
    icon: <Car className="h-8 w-8 text-primary" />,
    cta: 'View Drivers',
    href: '/admin/drivers', // Re-uses admin page
  },
];

function MainContent() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10">
        <div className="mb-8">
            <h1 className="text-3xl font-headline font-bold text-primary">Support Dashboard</h1>
            <p className="text-muted-foreground">
                Welcome back, Support Team. Manage user issues here.
            </p>
        </div>

         <section className="w-full py-8">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {supportFeatures.map((option) => (
                <Card
                  key={option.title}
                  className="flex flex-col justify-between overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl bg-card"
                >
                  <div>
                    <CardHeader className="p-6 flex-row items-center gap-4">
                      {option.icon}
                      <CardTitle className="font-headline text-xl text-foreground">{option.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <p className="text-muted-foreground">{option.description}</p>
                    </CardContent>
                  </div>
                  <div className="p-6 pt-0">
                    <Button asChild variant="secondary" className="mt-6 w-full">
                      <Link href={option.href}>{option.cta}</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function SupportDashboardPage() {
  const router = useRouter();

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="offcanvas">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Headset className="h-6 w-6 text-primary" />
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="font-bold text-lg">Support Team</span>
              <span className="text-sm text-muted-foreground">support@mbu.com</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
                <Link href="/support/dashboard">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/support/sos">
                  <Siren />
                  <span>SOS Alerts</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/support/complaints">
                  <MessageSquareWarning />
                  <span>Complaints</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
                <Link href="/support/rides">
                  <History />
                  <span>All Rides</span>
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
