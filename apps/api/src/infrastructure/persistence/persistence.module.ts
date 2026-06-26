import { DynamicModule, Module, Global } from '@nestjs/common';
import type { PersistenceDriver, PersistenceModuleOptions } from '@platform/persistence';
import {
  PERSISTENCE_HEALTH_CHECK,
  UNIT_OF_WORK,
} from '@platform/persistence';
import { USER_REPOSITORY } from '@platform/domain';
import {
  getPrismaClient,
  PrismaUserRepository,
  PrismaHealthCheck,
  disconnectPrisma,
} from '@platform/persistence-prisma';
import {
  TypeOrmUserRepository,
  TypeOrmHealthCheck,
} from '@platform/persistence-typeorm';
import {
  MongooseUserRepository,
  MongooseHealthCheck,
} from '@platform/persistence-mongoose';

@Global()
@Module({})
export class PersistenceModule {
  static forRoot(options: PersistenceModuleOptions): DynamicModule {
    const providers = PersistenceModule.createProviders(options.driver);

    return {
      module: PersistenceModule,
      providers: [
        ...providers,
        {
          provide: 'PERSISTENCE_DRIVER',
          useValue: options.driver,
        },
      ],
      exports: [USER_REPOSITORY, PERSISTENCE_HEALTH_CHECK, UNIT_OF_WORK],
    };
  }

  private static createProviders(driver: PersistenceDriver) {
    switch (driver) {
      case 'prisma':
        return [
          {
            provide: 'PRISMA_CLIENT',
            useFactory: () => getPrismaClient(),
          },
          {
            provide: USER_REPOSITORY,
            useFactory: (prisma: ReturnType<typeof getPrismaClient>) =>
              new PrismaUserRepository(prisma),
            inject: ['PRISMA_CLIENT'],
          },
          {
            provide: PERSISTENCE_HEALTH_CHECK,
            useFactory: (prisma: ReturnType<typeof getPrismaClient>) =>
              new PrismaHealthCheck(prisma),
            inject: ['PRISMA_CLIENT'],
          },
          {
            provide: UNIT_OF_WORK,
            useFactory: (prisma: ReturnType<typeof getPrismaClient>) => ({
              begin: async () => ({
                commit: async () => undefined,
                rollback: async () => undefined,
              }),
              execute: async <T>(work: () => Promise<T>) => prisma.$transaction(work),
            }),
            inject: ['PRISMA_CLIENT'],
          },
        ];
      case 'typeorm':
        return [
          {
            provide: USER_REPOSITORY,
            useClass: TypeOrmUserRepository,
          },
          {
            provide: PERSISTENCE_HEALTH_CHECK,
            useClass: TypeOrmHealthCheck,
          },
        ];
      case 'mongoose':
        return [
          {
            provide: USER_REPOSITORY,
            useClass: MongooseUserRepository,
          },
          {
            provide: PERSISTENCE_HEALTH_CHECK,
            useClass: MongooseHealthCheck,
          },
        ];
      default:
        throw new Error(`Unsupported persistence driver: ${driver as string}`);
    }
  }

  static async onModuleDestroy() {
    await disconnectPrisma();
  }
}
