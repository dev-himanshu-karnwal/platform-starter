export const API_VERSION = 'v1' as const;

export const API_PREFIX = `/api/${API_VERSION}` as const;

export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const PERMISSIONS = {
  USERS_READ: 'users:read',
  USERS_WRITE: 'users:write',
  USERS_DELETE: 'users:delete',
  ADMIN_ACCESS: 'admin:access',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const CACHE_KEYS = {
  USER_SESSION: 'user:session',
  REFRESH_TOKEN: 'auth:refresh',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

export const PERSISTENCE_DRIVERS = {
  PRISMA: 'prisma',
  TYPEORM: 'typeorm',
  MONGOOSE: 'mongoose',
} as const;

export type PersistenceDriver = (typeof PERSISTENCE_DRIVERS)[keyof typeof PERSISTENCE_DRIVERS];

export const TOKEN_TYPES = {
  ACCESS: 'access',
  REFRESH: 'refresh',
} as const;
