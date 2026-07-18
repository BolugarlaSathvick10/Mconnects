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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Bus,
  LayoutDashboard,
  History,
  Contact,
  BadgePercent,
  Settings,
  Phone,
  Mail,
  MapPin,
  LogOut,
  Moon,
  Sun,
  User,
  Menu,
  Users,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function MainContent() {
  const { toast } = useToast();

  const handleSaveContacts = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Contacts Saved!',
      description: 'Your emergency contacts have been saved successfully.',
    });
    (e.target as HTMLFormElement).reset();
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10">
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
              <CardDescription>
                Have questions? We'd love to hear from you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-muted-foreground">+91 12345 67890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-muted-foreground">support@mbutransport.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p className="text-muted-foreground">
                      Mohan Babu University, Tirupati, Andhra Pradesh
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
              <CardHeader>
                <CardTitle>Emergency Contacts</CardTitle>
                <CardDescription>
                  These numbers will be alerted when you use the SOS feature.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveContacts} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="user-number">Your Phone Number</Label>
                    <Input id="user-number" type="tel" placeholder="Your primary mobile number" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parent-number">Parent's Phone Number</Label>
                    <Input id="parent-number" type="tel" placeholder="Your parent or guardian's number" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="friend-number">Friend's Phone Number</Label>
                    <Input id="friend-number" type="tel" placeholder="A friend's contact number" required />
                  </div>
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                    Save Contacts
                  </Button>
                </form>
              </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}

export default function ContactPage() {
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
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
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
