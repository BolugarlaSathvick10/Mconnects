import Link from 'next/link';
import { AppHeader } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SignUpForm } from '@/components/auth/signup-form';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-16">
        <section className="space-y-6">
          <div className="space-y-3">
            <p className="inline-flex rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-sm font-medium text-primary">
              New student onboarding
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Create your account in a few quick steps.
            </h1>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              Add the minimum details once. After that, booking rides and tracking trips becomes a one-step flow.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <p className="text-sm font-medium text-foreground">Minimal data</p>
              <p className="mt-2 text-sm text-muted-foreground">Name, email, phone, and role are enough to start.</p>
            </div>
            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <p className="text-sm font-medium text-foreground">Guest-first</p>
              <p className="mt-2 text-sm text-muted-foreground">You only sign up when you decide to book a ride.</p>
            </div>
          </div>

          <Button asChild variant="outline" className="w-fit">
            <Link href="/dashboard">Browse as guest</Link>
          </Button>
        </section>

        <Card className="shadow-2xl">
          <CardHeader className="space-y-2 pb-4">
            <CardTitle className="text-2xl font-bold">Create account</CardTitle>
            <CardDescription>Use the details below to unlock booking.</CardDescription>
          </CardHeader>
          <CardContent>
            <SignUpForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
