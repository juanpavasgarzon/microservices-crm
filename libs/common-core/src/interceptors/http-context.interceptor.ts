import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';

import { CorrelationContext } from '../context/correlation.context';
import type { HttpContextRequest } from '../context/http-context.request';
import { runWithContexts } from '../context/run-contexts.util';
import { CORRELATION_ID_HEADER } from '../middlewares/correlation.middleware';
import { generateUuid } from '../utils';

@Injectable()
export class HttpContextInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<HttpContextRequest>();
    const correlationId = this.resolveCorrelationId(request);
    const user = request.userPayload;
    const customer = request.customerPayload;

    return new Observable((subscriber) => {
      const runHandler = (): void => {
        next.handle().subscribe({
          next: (value) => subscriber.next(value),
          error: (err) => subscriber.error(err),
          complete: () => subscriber.complete(),
        });
      };

      const runWithCorrelationAndContexts = (): void => {
        runWithContexts({ customer, user }, runHandler);
      };

      CorrelationContext.run({ correlationId }, runWithCorrelationAndContexts);
    });
  }

  private resolveCorrelationId(request: HttpContextRequest): string {
    if (request.correlationId) {
      return request.correlationId;
    }

    const headerValue = request.headers[CORRELATION_ID_HEADER];
    if (typeof headerValue === 'string' && headerValue.length > 0) {
      return headerValue;
    }

    return generateUuid();
  }
}
