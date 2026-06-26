export interface ITransaction {
  commit(): Promise<void>;
  rollback(): Promise<void>;
}

export interface IUnitOfWork {
  begin(): Promise<ITransaction>;
  execute<T>(work: (transaction: ITransaction) => Promise<T>): Promise<T>;
}

export interface PersistenceHealthResult {
  status: 'up' | 'down';
  latencyMs?: number;
  message?: string;
}

export interface IPersistenceHealthCheck {
  check(): Promise<PersistenceHealthResult>;
}

export const UNIT_OF_WORK = Symbol('UNIT_OF_WORK');
export const PERSISTENCE_HEALTH_CHECK = Symbol('PERSISTENCE_HEALTH_CHECK');

export type PersistenceDriver = 'prisma' | 'typeorm' | 'mongoose';

export interface PersistenceModuleOptions {
  driver: PersistenceDriver;
}
