import Link from 'next/link';
import { AppHeader } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/components/auth/login-form';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
        <section className="space-y-6">
          <div className="space-y-3">
            <p className="inline-flex rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-sm font-medium text-primary">
              Guest mode stays open until you book
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Login only when you are ready to book a ride.
            </h1>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              You can browse routes, offers, and schedules freely. Sign in here to unlock booking and tracking.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <p className="text-sm font-medium text-foreground">Fast booking</p>
              <p className="mt-2 text-sm text-muted-foreground">Save your details once and reuse them for future trips.</p>
            </div>
            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <p className="text-sm font-medium text-foreground">Role-based access</p>
              <p className="mt-2 text-sm text-muted-foreground">Student, driver, support, and admin views stay separated.</p>
            </div>
          </div>

          <Button asChild variant="outline" className="w-fit">
            <Link href="/dashboard">Continue browsing as guest</Link>
          </Button>
        </section>

        <Card className="shadow-2xl">
          <CardHeader className="space-y-2 pb-4">
            <CardTitle className="text-2xl font-bold">Login</CardTitle>
            <CardDescription>Use your details to unlock booking.</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
