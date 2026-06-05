import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';

import { CorrelationContext, type RpcEnvelope } from '../context';
import { runWithContexts } from '../context/run-contexts.util';
import { generateUuid } from '../utils';

@Injectable()
export class RpcContextInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const rpcContext = context.switchToRpc();
    const incoming = rpcContext.getData<RpcEnvelope<unknown>>();

    let correlationId: string;
    let data: unknown;
    let customer: RpcEnvelope<unknown>['customer'] | undefined;
    let user: RpcEnvelope<unknown>['user'] | undefined;

    if (this.isEnvelope(incoming)) {
      correlationId = incoming.correlationId;
      data = incoming.data;
      customer = incoming.customer;
      user = incoming.user;
    } else {
      correlationId = generateUuid();
      data = incoming;
    }

    context.getArgs()[0] = data;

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

  private isEnvelope(value: unknown): value is RpcEnvelope<unknown> {
    return (
      typeof value === 'object' &&
      value !== null &&
      'correlationId' in value &&
      typeof (value as RpcEnvelope<unknown>).correlationId === 'string'
    );
  }
}
