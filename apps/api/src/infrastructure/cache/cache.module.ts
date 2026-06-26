import { Module, Global } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-yet';
import { parseApiEnv } from '@platform/config';

const env = parseApiEnv();

@Global()
@Module({
  imports: [
    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: async () => ({
        store: await redisStore({ url: env.REDIS_URL }),
        ttl: 60_000,
      }),
    }),
  ],
  exports: [CacheModule],
})
export class CacheInfrastructureModule {}
