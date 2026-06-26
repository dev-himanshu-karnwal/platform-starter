/**
 * TypeORM adapter scaffold.
 * Implement TypeOrmUserRepository when switching PERSISTENCE_DRIVER=typeorm.
 */
import type { IPersistenceHealthCheck, PersistenceHealthResult } from '@platform/persistence';
import type { IUserRepository } from '@platform/domain';

export class TypeOrmHealthCheck implements IPersistenceHealthCheck {
  async check(): Promise<PersistenceHealthResult> {
    return {
      status: 'down',
      message: 'TypeORM adapter not configured. Install typeorm and implement health check.',
    };
  }
}

export class TypeOrmUserRepository implements IUserRepository {
  async findById(): Promise<null> {
    throw new Error('TypeORM adapter not implemented. See packages/persistence-typeorm/README.md');
  }

  async findByEmail(): Promise<null> {
    throw new Error('TypeORM adapter not implemented');
  }

  async findAll(): Promise<{ users: never[]; total: number }> {
    throw new Error('TypeORM adapter not implemented');
  }

  async save(): Promise<void> {
    throw new Error('TypeORM adapter not implemented');
  }

  async delete(): Promise<void> {
    throw new Error('TypeORM adapter not implemented');
  }

  async existsByEmail(): Promise<boolean> {
    throw new Error('TypeORM adapter not implemented');
  }
}
