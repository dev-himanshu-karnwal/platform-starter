import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
} from '@tanstack/react-query';
import type { ApiClient } from '@platform/api-client';
import type { LoginRequestDto, UserResponseDto } from '@platform/contracts';

export const queryKeys = {
  users: {
    all: ['users'] as const,
    list: (page?: number, limit?: number) => ['users', 'list', page, limit] as const,
    detail: (id: string) => ['users', id] as const,
  },
  auth: {
    me: ['auth', 'me'] as const,
  },
};

export function useUsers(
  client: ApiClient,
  params?: { page?: number; limit?: number },
  options?: Omit<UseQueryOptions<UserResponseDto[]>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({
    queryKey: queryKeys.users.list(params?.page, params?.limit),
    queryFn: () => client.users.list(params),
    ...options,
  });
}

export function useUser(
  client: ApiClient,
  id: string,
  options?: Omit<UseQueryOptions<UserResponseDto>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => client.users.get(id),
    enabled: !!id,
    ...options,
  });
}

export function useLogin(client: ApiClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: LoginRequestDto) => client.auth.login(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
  });
}

export function useCreateUser(client: ApiClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { email: string; name: string; password: string; role?: string }) =>
      client.users.create(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
  });
}

export function useDeleteUser(client: ApiClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => client.users.delete(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
  });
}
