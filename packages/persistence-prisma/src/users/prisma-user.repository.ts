import type { PrismaClient } from '@prisma/client';
import type { IUserRepository } from '@platform/domain';
import { User, type UserId, type Email } from '@platform/domain';
import { UserPersistenceMapper } from './user-persistence.mapper.js';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: UserId): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { id } });
    return record ? UserPersistenceMapper.toDomain(record) : null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { email } });
    return record ? UserPersistenceMapper.toDomain(record) : null;
  }

  async findAll(options?: {
    page?: number;
    limit?: number;
  }): Promise<{ users: User[]; total: number }> {
    const page = options?.page ?? 1;
    const limit = options?.limit ?? 20;
    const skip = (page - 1) * limit;

    const [records, total] = await Promise.all([
      this.prisma.user.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count(),
    ]);

    return {
      users: records.map(UserPersistenceMapper.toDomain),
      total,
    };
  }

  async save(user: User): Promise<void> {
    const data = UserPersistenceMapper.toCreateInput(user);
    await this.prisma.user.upsert({
      where: { id: data.id },
      create: data,
      update: {
        email: data.email,
        name: data.name,
        role: data.role,
        passwordHash: data.passwordHash,
        isActive: data.isActive,
      },
    });
  }

  async delete(id: UserId): Promise<void> {
    await this.prisma.user.delete({ where: { id } });
  }

  async existsByEmail(email: Email): Promise<boolean> {
    const count = await this.prisma.user.count({ where: { email } });
    return count > 0;
  }
}
