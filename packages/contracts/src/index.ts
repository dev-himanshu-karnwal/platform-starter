import type { ErrorCode } from '@platform/errors';
import type { Role } from '@platform/constants';

export interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: ApiMeta;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: ErrorCode;
    message: string;
    details?: Array<{ field?: string; message: string }>;
  };
}

export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface UserResponseDto {
  id: string;
  email: string;
  name: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequestDto {
  email: string;
  name: string;
  password: string;
  role?: Role;
}

export interface UpdateUserRequestDto {
  name?: string;
  role?: Role;
  isActive?: boolean;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface AuthTokensDto {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AuthResponseDto {
  user: UserResponseDto;
  tokens: AuthTokensDto;
}

export interface RefreshTokenRequestDto {
  refreshToken: string;
}

export interface HealthCheckDto {
  status: 'ok' | 'error';
  timestamp: string;
  services: Record<string, { status: 'up' | 'down'; latencyMs?: number }>;
}

export function createApiResponse<T>(data: T, meta?: ApiMeta): ApiResponse<T> {
  return { success: true, data, ...(meta ? { meta } : {}) };
}

export function createApiError(
  code: ErrorCode,
  message: string,
  details?: Array<{ field?: string; message: string }>,
): ApiErrorResponse {
  return {
    success: false,
    error: { code, message, ...(details ? { details } : {}) },
  };
}
