'use client';

import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import type { UserResponseDto } from '@platform/contracts';

interface AuthState {
  user: UserResponseDto | null;
  accessToken: string | null;
  refreshToken: string | null;
}

interface AuthContextValue extends AuthState {
  setAuth: (auth: AuthState) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = 'platform_auth';

function loadAuth(): AuthState {
  if (typeof window === 'undefined') {
    return { user: null, accessToken: null, refreshToken: null };
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as AuthState;
  } catch {
    // ignore
  }
  return { user: null, accessToken: null, refreshToken: null };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuthState] = useState<AuthState>(loadAuth);

  const setAuth = useCallback((newAuth: AuthState) => {
    setAuthState(newAuth);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newAuth));
  }, []);

  const logout = useCallback(() => {
    setAuthState({ user: null, accessToken: null, refreshToken: null });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      ...auth,
      setAuth,
      logout,
      isAuthenticated: !!auth.accessToken,
    }),
    [auth, setAuth, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
