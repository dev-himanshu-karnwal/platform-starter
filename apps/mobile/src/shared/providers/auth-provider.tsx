import * as SecureStore from 'expo-secure-store';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { UserResponseDto } from '@platform/contracts';

interface AuthState {
  user: UserResponseDto | null;
  accessToken: string | null;
  refreshToken: string | null;
}

interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (auth: AuthState) => Promise<void>;
  logout: () => Promise<void>;
}

const STORAGE_KEY = 'platform_auth';

const AuthContext = createContext<AuthContextValue | null>(null);

const emptyAuth: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
};

async function loadAuth(): Promise<AuthState> {
  try {
    const stored = await SecureStore.getItemAsync(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as AuthState;
  } catch {
    // ignore corrupt storage
  }
  return emptyAuth;
}

async function persistAuth(auth: AuthState): Promise<void> {
  if (!auth.accessToken) {
    await SecureStore.deleteItemAsync(STORAGE_KEY);
    return;
  }
  await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(auth));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuthState] = useState<AuthState>(emptyAuth);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    void loadAuth().then((stored) => {
      if (mounted) {
        setAuthState(stored);
        setIsLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const setAuth = useCallback(async (newAuth: AuthState) => {
    setAuthState(newAuth);
    await persistAuth(newAuth);
  }, []);

  const logout = useCallback(async () => {
    setAuthState(emptyAuth);
    await SecureStore.deleteItemAsync(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      ...auth,
      isAuthenticated: !!auth.accessToken,
      isLoading,
      setAuth,
      logout,
    }),
    [auth, isLoading, setAuth, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
