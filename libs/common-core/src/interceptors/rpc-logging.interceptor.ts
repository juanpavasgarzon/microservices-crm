import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

import { sanitizeForLog } from '../logger/sanitize-log-data';

@Injectable()
export class RpcLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RpcLoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const rpcData = context.switchToRpc().getContext<Record<string, unknown>>();
    const pattern = JSON.stringify(sanitizeForLog(rpcData));
    const startedAt = Date.now();

    this.logger.log(`→ ${pattern}`);

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - startedAt;
          this.logger.log(`← ${pattern} (${duration}ms)`);
        },
        error: (err: unknown) => {
          const duration = Date.now() - startedAt;
          const sanitizedError = sanitizeForLog(err);
          this.logger.error(`✗ ${pattern} (${duration}ms): ${JSON.stringify(sanitizedError)}`);
        },
      }),
    );
  }
}
