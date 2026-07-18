'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Car,
  Users,
  Bus,
  Siren,
  ShieldCheck,
  Clock,
  CircleDollarSign,
  Headset,
  Map,
  LayoutDashboard,
  History,
  Contact,
  BadgePercent,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeader } from '@/components/layout/header';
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
import { useRouter } from 'next/navigation';
import { readAuthSession, type AuthSession } from '@/lib/auth-session';

const transportOptions = [
  {
    title: 'Auto Ride',
    description: 'On-demand auto rides for your daily commute.',
    icon: <Car className="h-8 w-8 text-primary" />,
    cta: 'Book Now',
    href: '/book-auto',
    buttonVariant: 'default' as const,
    buttonClass: 'bg-primary hover:bg-primary/90',
  },
  {
    title: 'Student Driven Ride',
    description: 'Student drivers helping students, ~25 mins ride.',
    icon: <Users className="h-8 w-8 text-primary" />,
    cta: 'Book Now',
    href: '/student-ride',
    buttonVariant: 'default' as const,
    buttonClass: 'bg-accent hover:bg-accent/90',
  },
  {
    title: 'APSRTC Bus Tracking',
    description: 'Government service with live tracking.',
    icon: <Bus className="h-8 w-8 text-primary" />,
    cta: 'View Schedule',
    href: '/bus-schedule',
    buttonVariant: 'secondary' as const,
  },
];

const features = [
  {
    icon: <Siren className="h-10 w-10 text-primary" />,
    title: 'Emergency SOS',
    description: 'Instantly alert authorities and contacts in case of an emergency.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Safety First',
    description: 'All our drivers are verified to ensure your safety and peace of mind.',
  },
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: 'Timely Service',
    description: 'Punctuality is our priority. Get to your destination on time, every time.',
  },
  {
    icon: <CircleDollarSign className="h-10 w-10 text-primary" />,
    title: 'Affordable Rates',
    description: 'We offer the most competitive prices for student transportation.',
  },
  {
    icon: <Headset className="h-10 w-10 text-primary" />,
    title: '24/7 Support',
    description: 'Our support team is always available to assist you with any issues.',
  },
  {
    icon: <Map className="h-10 w-10 text-primary" />,
    title: 'Live Tracking',
    description: 'Track your ride in real-time from the moment you book until you arrive.',
  },
];

function MainContent({ session }: { session?: AuthSession | null }) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <section className="relative w-full overflow-hidden py-16 md:py-20 lg:py-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(30,64,175,0.12),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.08),_transparent_40%)]" />
          <div className="container relative px-4 md:px-6">
            <div className="mx-auto max-w-4xl space-y-6 text-center">
              <div className="flex justify-center">
                <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-sm font-medium text-primary">
                  {session ? `Signed in as ${session.name}` : 'Guest mode enabled'}
                </span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Student Transportation <span className="text-primary">Made Simple</span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
                Safe, reliable, and affordable transit between Mohan Babu University and Tirupati.
                Browse freely, then sign in only when you are ready to book.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href="/book-auto">Book Auto</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                  <Link href="/student-ride">Student Ride</Link>
                </Button>
                {!session ? (
                  <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                    <Link href="/signup">Create Account</Link>
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {transportOptions.map((option) => (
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
                    <Button asChild variant={option.buttonVariant} className={`mt-6 w-full ${option.buttonClass || ''}`}>
                      <Link href={option.href}>{option.cta}</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-foreground">
                  Why Choose MBU Transport?
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We are committed to providing a seamless and secure transportation experience, tailored for students.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              {features.map((feature) => (
                <div key={feature.title} className="grid gap-4 text-center">
                  <div className="mx-auto">{feature.icon}</div>
                  <div className="grid gap-1">
                    <h3 className="text-lg font-bold font-headline">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setSession(readAuthSession());
    setIsMounted(true);
  }, []);

  if (!isMounted || !session) {
    return <MainContent />;
  }

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="offcanvas">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <User className="h-6 w-6 text-primary" />
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="font-bold text-lg">{session.name}</span>
              <span className="text-sm text-muted-foreground">{session.email}</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
                <Link href="/dashboard">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </Button>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Button asChild variant="ghost" className="w-full justify-start">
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
        <MainContent session={session} />
      </SidebarInset>
    </SidebarProvider>
  );
}
