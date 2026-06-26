/**
 * Mongoose adapter scaffold.
 * Implement MongooseUserRepository when switching PERSISTENCE_DRIVER=mongoose.
 */
import type { IPersistenceHealthCheck, PersistenceHealthResult } from '@platform/persistence';
import type { IUserRepository } from '@platform/domain';

export class MongooseHealthCheck implements IPersistenceHealthCheck {
  async check(): Promise<PersistenceHealthResult> {
    return {
      status: 'down',
      message: 'Mongoose adapter not configured. Install mongoose and implement health check.',
    };
  }
}

export class MongooseUserRepository implements IUserRepository {
  async findById(): Promise<null> {
    throw new Error('Mongoose adapter not implemented. See packages/persistence-mongoose/README.md');
  }

  async findByEmail(): Promise<null> {
    throw new Error('Mongoose adapter not implemented');
  }

  async findAll(): Promise<{ users: never[]; total: number }> {
    throw new Error('Mongoose adapter not implemented');
  }

  async save(): Promise<void> {
    throw new Error('Mongoose adapter not implemented');
  }

  async delete(): Promise<void> {
    throw new Error('Mongoose adapter not implemented');
  }

  async existsByEmail(): Promise<boolean> {
    throw new Error('Mongoose adapter not implemented');
  }
}
