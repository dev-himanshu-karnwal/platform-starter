import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { parseApiEnv } from '@platform/config';

const env = parseApiEnv();

@Module({
  imports: [
    BullModule.forRoot({
      connection: { url: env.REDIS_URL },
    }),
    BullModule.registerQueue({ name: 'email' }),
    BullModule.registerQueue({ name: 'background' }),
  ],
  exports: [BullModule],
})
export class QueueModule {}
