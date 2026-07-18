'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Bus, User, Menu, ChevronLeft, Headset, LogIn, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SOSButton } from '../sos-button';
import { SidebarTrigger } from '../ui/sidebar';
import { clearAuthSession, readAuthSession, type AuthSession } from '@/lib/auth-session';

export function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(readAuthSession());
  }, []);

  const isAuthenticated = Boolean(session);
  const isDashboard = pathname.endsWith('/dashboard') && isAuthenticated;
  const isAdmin = pathname.startsWith('/admin');
  const isDriver = pathname.startsWith('/driver');
  const isSupport = pathname.startsWith('/support');

  const getDashboardLink = () => {
    if (isAdmin) return "/admin/dashboard";
    if (isDriver) return "/driver/dashboard";
    if (isSupport) return "/support/dashboard";
    return "/dashboard";
  }

  const getTitle = () => {
    if (!isAuthenticated) return 'MCONNECTS Guest';
    if (isAdmin) return "MCONNECTS Admin";
    if (isDriver) return "MCONNECTS Driver";
    if (isSupport) return "MCONNECTS Support";
    return "MCONNECTS";
  }

  const handleLogout = () => {
    clearAuthSession();
    setSession(null);
    router.push('/dashboard');
  };

  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
      <div className="flex items-center gap-2">
        {isDashboard ? (
          <SidebarTrigger>
            <Menu className="h-6 w-6" />
          </SidebarTrigger>
        ) : pathname !== '/dashboard' ? (
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Back</span>
          </Button>
        ) : (
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-lg font-semibold md:text-base font-headline"
          >
            <Bus className="h-5 w-5 text-primary" />
            <span className="font-bold text-foreground">MCONNECTS</span>
          </Link>
        )}
        {pathname !== '/dashboard' && (
          <Link
            href={getDashboardLink()}
            className="flex items-center gap-2 text-lg font-semibold md:text-base font-headline"
          >
            <span className="sr-only">MCONNECTS</span>
            <span className="font-bold text-foreground">{getTitle()}</span>
          </Link>
        )}
      </div>

      <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        {isAuthenticated && !isAdmin && !isDriver && !isSupport && <SOSButton />}
        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                {isSupport ? <Headset className="h-5 w-5" /> : <User className="h-5 w-5" />}
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/map')}>Book a Ride</DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push('/contact')}>Support</DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push('/offers')}>Offers</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <Link href="/login">
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/signup">
                <UserPlus className="h-4 w-4" />
                <span>Sign Up</span>
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
