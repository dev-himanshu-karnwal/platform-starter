import type { User, UserId, Email } from '../user.entity.js';

export interface IUserRepository {
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  findAll(options?: { page?: number; limit?: number }): Promise<{ users: User[]; total: number }>;
  save(user: User): Promise<void>;
  delete(id: UserId): Promise<void>;
  existsByEmail(email: Email): Promise<boolean>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
