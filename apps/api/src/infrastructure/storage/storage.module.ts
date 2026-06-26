import { Module, Global } from '@nestjs/common';
import { STORAGE_PORT, LocalStorageAdapter, S3StorageAdapter } from '@platform/storage';
import { parseApiEnv } from '@platform/config';

const env = parseApiEnv();

@Global()
@Module({
  providers: [
    {
      provide: STORAGE_PORT,
      useFactory: () => {
        if (env.STORAGE_DRIVER === 's3') {
          return new S3StorageAdapter({
            bucket: env.AWS_S3_BUCKET ?? '',
            region: env.AWS_S3_REGION ?? '',
            accessKeyId: env.AWS_ACCESS_KEY_ID ?? '',
            secretAccessKey: env.AWS_SECRET_ACCESS_KEY ?? '',
          });
        }
        return new LocalStorageAdapter({ basePath: env.STORAGE_LOCAL_PATH });
      },
    },
  ],
  exports: [STORAGE_PORT],
})
export class StorageInfrastructureModule {}
