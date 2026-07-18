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
import { Button } from '@/components/ui/button';
import {
  Bus,
  LayoutDashboard,
  History,
  Contact,
  BadgePercent,
  Settings,
  Ticket,
  Clock,
  LogOut,
  Moon,
  Sun,
  User,
  Menu,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const offers = [
  {
    title: '20% off on your next 5 auto rides',
    code: 'AUTO20',
    description: 'Enjoy a 20% discount on your next five auto rides booked through the app. Maximum discount of ₹10 per ride.',
    expiry: '2024-08-31',
  },
  {
    title: 'Free Bus Pass for a Week',
    code: 'BUSFREE',
    description: 'Get a free weekly pass for all APSRTC buses on campus routes. Limited time offer.',
    expiry: '2024-08-15',
  },
  {
    title: 'Refer a Friend, Get ₹50',
    code: 'REFER50',
    description: 'Refer a friend to the MCONNECTS app and get ₹50 in your wallet when they complete their first ride.',
    expiry: '2024-09-30',
  },
    {
    title: 'Morning Commute Special',
    code: 'MORNING10',
    description: 'Get 10% off on all rides booked between 7 AM and 9 AM. Applicable on both auto and bus tickets.',
    expiry: '2024-08-31',
  },
];

function MainContent() {
  const { toast } = useToast();

  const handleClaim = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: 'Offer Code Copied!',
      description: `Code "${code}" has been copied to your clipboard. Apply it during checkout.`,
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-headline font-bold text-primary">Deals & Offers</h1>
          <p className="text-muted-foreground">
            Exclusive deals for MBU students. Save more on your daily commute!
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <Card key={offer.code} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Ticket className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{offer.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{offer.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0 flex flex-col gap-4">
                 <div className="flex items-center text-xs text-muted-foreground gap-2">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Expires on {offer.expiry}</span>
                </div>
                <Button onClick={() => handleClaim(offer.code)} className="w-full bg-accent">
                  Claim Offer
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}

export default function OffersPage() {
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
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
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
