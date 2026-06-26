import { Module } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { parseApiEnv } from '@platform/config';
import { PersistenceModule } from './infrastructure/persistence/persistence.module';
import { CacheInfrastructureModule } from './infrastructure/cache/cache.module';
import { QueueModule } from './infrastructure/queue/queue.module';
import { StorageInfrastructureModule } from './infrastructure/storage/storage.module';
import { HealthModule } from './infrastructure/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';

const env = parseApiEnv();

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: env.RATE_LIMIT_TTL * 1000,
        limit: env.RATE_LIMIT_MAX,
      },
    ]),
    PersistenceModule.forRoot({ driver: env.PERSISTENCE_DRIVER }),
    CacheInfrastructureModule,
    QueueModule,
    StorageInfrastructureModule,
    HealthModule,
    AuthModule,
    UsersModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
