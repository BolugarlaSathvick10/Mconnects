'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Car,
  LogOut,
  User,
  LayoutDashboard,
  History,
  Phone,
  CreditCard,
  Shield,
  Edit,
  Save,
  Star,
} from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const driverAvatar = PlaceHolderImages.find(p => p.id === 'driver-avatar-1');

function MainContent() {
    const { toast } = useToast();

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Profile Updated",
            description: "Your profile information has been saved.",
        });
    }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-10 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Driver Profile</CardTitle>
            <CardDescription>
              View and manage your personal and vehicle information.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-8">
                <div className="flex items-center gap-6">
                    {driverAvatar && (
                        <Image
                        src={driverAvatar.imageUrl}
                        alt={driverAvatar.description}
                        data-ai-hint={driverAvatar.imageHint}
                        width={120}
                        height={120}
                        className="rounded-full"
                        />
                    )}
                    <div className="space-y-1">
                        <h2 className="text-2xl font-bold">Ramesh Kumar</h2>
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Star className="w-5 h-5 fill-primary text-primary" />
                            <span>4.8 (150+ rides)</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Joined July 2024</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue="Ramesh Kumar" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" defaultValue="+91 9876543210" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="aadhar">Aadhar Number</Label>
                        <Input id="aadhar" defaultValue="1234 5678 9012" disabled />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="license">Driving License</Label>
                        <Input id="license" defaultValue="AP03 20180012345" disabled />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="vehicle-model">Vehicle Model</Label>
                        <Input id="vehicle-model" defaultValue="Bajaj RE" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="vehicle-plate">Vehicle Plate Number</Label>
                        <Input id="vehicle-plate" defaultValue="AP 03 N 1234" />
                    </div>
                </div>
                 <Button type="submit" className="w-full sm:w-auto">
                    <Save className="mr-2 h-4 w-4" /> Save Changes
                </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function DriverProfilePage() {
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
              <Button asChild variant="ghost" className="w-full justify-start">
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
              <Button asChild variant="ghost" className="w-full justify-start" data-active="true">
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
