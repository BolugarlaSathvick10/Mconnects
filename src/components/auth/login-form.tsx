'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { saveAuthSession } from '@/lib/auth-session';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState('student');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nextPath = searchParams.get('next') || '/dashboard';

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '');

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          role,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error || 'Login failed.');
        return;
      }

      saveAuthSession({
        name: payload.user.name,
        email: payload.user.email,
        role: payload.user.role,
      });

      if (payload.user.role === 'admin') {
        router.push('/admin/dashboard');
        return;
      }

      if (payload.user.role === 'driver') {
        router.push('/driver/dashboard');
        return;
      }

      if (payload.user.role === 'support') {
        router.push('/support/dashboard');
        return;
      }

      router.push(nextPath);
    } catch {
      setError('Login request failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-6">
      <form onSubmit={handleLogin}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="role">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="driver">Auto Driver</SelectItem>
                <SelectItem value="support">MBU Support</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link href="/forgot-password" className="ml-auto inline-block text-sm underline">
                Forgot your password?
              </Link>
            </div>
            <Input id="password" name="password" type="password" required placeholder="********" />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <div className="text-xs text-muted-foreground">Select your role to login.</div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>
        </div>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        New here?{' '}
        <Link href={`/signup?next=${encodeURIComponent(nextPath)}`} className="font-medium text-primary underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </div>
  );
}
