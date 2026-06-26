import { PrismaClient } from '@prisma/client';
import type { IPersistenceHealthCheck, PersistenceHealthResult } from '@platform/persistence';

let prismaInstance: PrismaClient | null = null;

export function getPrismaClient(): PrismaClient {
  if (!prismaInstance) {
    prismaInstance = new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    });
  }
  return prismaInstance;
}

export async function disconnectPrisma(): Promise<void> {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
  }
}

export class PrismaHealthCheck implements IPersistenceHealthCheck {
  constructor(private readonly prisma: PrismaClient) {}

  async check(): Promise<PersistenceHealthResult> {
    const start = Date.now();
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'up', latencyMs: Date.now() - start };
    } catch (error) {
      return {
        status: 'down',
        latencyMs: Date.now() - start,
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

export { PrismaUserRepository } from './users/prisma-user.repository.js';
export { UserPersistenceMapper } from './users/user-persistence.mapper.js';
