import { ROLES } from '@platform/constants';
import {
  User,
  createUserId,
  createEmail,
  type IUserRepository,
  type UserId,
  type Email,
} from '@platform/domain';
import { generateId } from '@platform/utils';

export class InMemoryUserRepository implements IUserRepository {
  private readonly users = new Map<string, User>();

  async findById(id: UserId): Promise<User | null> {
    return this.users.get(id) ?? null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email === email) return user;
    }
    return null;
  }

  async findAll(options?: {
    page?: number;
    limit?: number;
  }): Promise<{ users: User[]; total: number }> {
    const all = Array.from(this.users.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
    const page = options?.page ?? 1;
    const limit = options?.limit ?? 20;
    const start = (page - 1) * limit;
    return {
      users: all.slice(start, start + limit),
      total: all.length,
    };
  }

  async save(user: User): Promise<void> {
    this.users.set(user.id, user);
  }

  async delete(id: UserId): Promise<void> {
    this.users.delete(id);
  }

  async existsByEmail(email: Email): Promise<boolean> {
    return (await this.findByEmail(email)) !== null;
  }

  clear(): void {
    this.users.clear();
  }
}

export function createTestUser(overrides?: Partial<{
  id: string;
  email: string;
  name: string;
  role: typeof ROLES.USER;
  passwordHash: string;
  isActive: boolean;
}>): User {
  const now = new Date();
  return User.create({
    id: createUserId(overrides?.id ?? generateId()),
    email: createEmail(overrides?.email ?? `test-${generateId()}@example.com`),
    name: overrides?.name ?? 'Test User',
    role: overrides?.role ?? ROLES.USER,
    passwordHash: overrides?.passwordHash ?? 'hashed-password',
    isActive: overrides?.isActive ?? true,
    createdAt: now,
    updatedAt: now,
  });
}