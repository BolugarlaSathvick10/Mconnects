export type AuthRole = 'student' | 'driver' | 'admin' | 'support';

export interface AuthSession {
  name: string;
  email: string;
  role: AuthRole;
}

const AUTH_SESSION_KEY = 'mconnects-auth-session';

export function readAuthSession(): AuthSession | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const storedValue = window.localStorage.getItem(AUTH_SESSION_KEY);
  if (!storedValue) {
    return null;
  }

  try {
    const parsedValue = JSON.parse(storedValue) as Partial<AuthSession>;

    if (!parsedValue.name || !parsedValue.email || !parsedValue.role) {
      return null;
    }

    return {
      name: parsedValue.name,
      email: parsedValue.email,
      role: parsedValue.role,
    };
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

export function clearAuthSession() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(AUTH_SESSION_KEY);
}