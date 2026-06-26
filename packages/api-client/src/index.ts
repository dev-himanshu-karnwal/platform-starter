import { ErrorCode } from '@platform/errors';
import type {
  ApiResult,
  ApiResponse,
  AuthResponseDto,
  LoginRequestDto,
  RefreshTokenRequestDto,
  UserResponseDto,
  PaginationQuery,
} from '@platform/contracts';

export interface ApiClientConfig {
  baseUrl: string;
  getAccessToken?: () => string | null;
  onUnauthorized?: () => void;
}

export class ApiClientError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

export class ApiClient {
  constructor(private readonly config: ApiClientConfig) {}

  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
    options?: { auth?: boolean },
  ): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (options?.auth !== false && this.config.getAccessToken) {
      const token = this.config.getAccessToken();
      if (token) headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${this.config.baseUrl}${path}`, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const result = (await response.json()) as ApiResult<T>;

    if (!result.success) {
      if (result.error.code === ErrorCode.UNAUTHORIZED) {
        this.config.onUnauthorized?.();
      }
      throw new ApiClientError(result.error.code, result.error.message, response.status);
    }

    return (result as ApiResponse<T>).data;
  }

  auth = {
    login: (data: LoginRequestDto) =>
      this.request<AuthResponseDto>('POST', '/auth/login', data, { auth: false }),
    refresh: (data: RefreshTokenRequestDto) =>
      this.request<AuthResponseDto>('POST', '/auth/refresh', data, { auth: false }),
  };

  users = {
    list: (query?: PaginationQuery) => {
      const params = new URLSearchParams();
      if (query?.page) params.set('page', String(query.page));
      if (query?.limit) params.set('limit', String(query.limit));
      const qs = params.toString();
      return this.request<UserResponseDto[]>('GET', `/users${qs ? `?${qs}` : ''}`);
    },
    get: (id: string) => this.request<UserResponseDto>('GET', `/users/${id}`),
    create: (data: { email: string; name: string; password: string; role?: string }) =>
      this.request<UserResponseDto>('POST', '/users', data),
    update: (id: string, data: { name?: string; role?: string; isActive?: boolean }) =>
      this.request<UserResponseDto>('PATCH', `/users/${id}`, data),
    delete: (id: string) => this.request<{ deleted: boolean }>('DELETE', `/users/${id}`),
  };

  health = {
    check: () => this.request<Record<string, unknown>>('GET', '/health', undefined, { auth: false }),
  };
}

export function createApiClient(config: ApiClientConfig): ApiClient {
  return new ApiClient(config);
}
