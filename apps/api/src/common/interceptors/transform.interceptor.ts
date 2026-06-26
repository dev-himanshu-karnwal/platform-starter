import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import type { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { createApiResponse, type ApiMeta } from '@platform/contracts';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((data) => {
        if (data && typeof data === 'object' && 'success' in data) {
          return data;
        }
        if (
          data &&
          typeof data === 'object' &&
          'data' in data &&
          'meta' in data &&
          (data as { meta: unknown }).meta
        ) {
          const { data: inner, meta } = data as { data: unknown; meta: ApiMeta };
          return createApiResponse(inner, meta);
        }
        return createApiResponse(data);
      }),
    );
  }
}
