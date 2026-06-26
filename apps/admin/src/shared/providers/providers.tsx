'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createApiClient, type ApiClient } from '@platform/api-client';
import { AuthProvider, useAuth } from './auth-provider';

const ApiClientContext = createContext<ApiClient | null>(null);

function ApiProvider({ children }: { children: ReactNode }) {
  const { accessToken, logout } = useAuth();
  const [client] = useState(() =>
    createApiClient({
      baseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1',
      getAccessToken: () => accessToken,
      onUnauthorized: logout,
    }),
  );

  return <ApiClientContext.Provider value={client}>{children}</ApiClientContext.Provider>;
}

export function useApiClient() {
  const client = useContext(ApiClientContext);
  if (!client) throw new Error('useApiClient must be used within Providers');
  return client;
}

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 30_000, retry: 1 },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ApiProvider>{children}</ApiProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
