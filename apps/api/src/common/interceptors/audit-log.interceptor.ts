import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import type { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { createLogger } from '@platform/logger';

const auditLogger = createLogger({ service: 'audit' });

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  constructor(private readonly action: string, private readonly resource: string) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<{ user?: { id: string }; method: string; params?: { id?: string } }>();
    const userId = request.user?.id;

    return next.handle().pipe(
      tap(() => {
        auditLogger.info('Audit event', {
          action: this.action,
          resource: this.resource,
          ...(request.params?.id ? { resourceId: request.params.id } : {}),
          ...(userId ? { userId } : {}),
          method: request.method,
        });
      }),
    );
  }
}
