import { Injectable } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult, HealthCheckError } from '@nestjs/terminus';
import { Inject } from '@nestjs/common';
import { PERSISTENCE_HEALTH_CHECK } from '@platform/persistence';
import type { IPersistenceHealthCheck } from '@platform/persistence';

@Injectable()
export class PersistenceHealthIndicator extends HealthIndicator {
  constructor(
    @Inject(PERSISTENCE_HEALTH_CHECK)
    private readonly persistenceHealth: IPersistenceHealthCheck,
  ) {
    super();
  }

  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    const result = await this.persistenceHealth.check();
    if (result.status === 'up') {
      return this.getStatus(key, true, { latencyMs: result.latencyMs });
    }
    throw new HealthCheckError('Persistence check failed', this.getStatus(key, false, { message: result.message }));
  }
}
