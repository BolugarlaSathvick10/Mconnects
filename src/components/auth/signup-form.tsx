'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { saveAuthSession } from '@/lib/auth-session';

export function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState('student');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const nextPath = searchParams.get('next') || '/dashboard';

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('student-name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone-number') || '').trim();
    const rollNumber = String(formData.get('roll-number') || '').trim();
    const password = String(formData.get('password') || '');
    const confirmPassword = String(formData.get('confirm-password') || '');

    if (password !== confirmPassword) {
      toast({
        variant: 'destructive',
        title: 'Passwords do not match',
        description: 'Please re-enter the same password in both fields.',
      });
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          phone,
          rollNumber,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error || 'Signup failed.');
        return;
      }

      saveAuthSession({
        name: payload.user.name,
        email: payload.user.email,
        role: payload.user.role,
      });

      toast({
        title: 'Account Created',
        description: 'Your account is ready.',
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
      setError('Signup request failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-6">
      <form onSubmit={handleSignUp}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="student-name">Student Name</Label>
            <Input id="student-name" name="student-name" placeholder="Student Name" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="roll-number">Student Roll Number</Label>
            <Input id="roll-number" name="roll-number" placeholder="Student Roll Number" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone-number">Phone Number</Label>
            <Input id="phone-number" name="phone-number" type="tel" placeholder="Phone Number" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="role">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="driver">Auto Driver</SelectItem>
                <SelectItem value="support">MBU Support</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="********" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input id="confirm-password" name="confirm-password" type="password" placeholder="********" required />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" className="w-full bg-accent hover:bg-accent/90 mt-4" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Sign Up'}
          </Button>
        </div>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Button asChild variant="link" className="h-auto p-0 text-sm">
          <Link href={`/login?next=${encodeURIComponent(nextPath)}`}>Login here</Link>
        </Button>
      </p>
    </div>
  );
}
