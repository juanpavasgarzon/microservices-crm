import { Logger } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import { catchError, defaultIfEmpty, firstValueFrom, throwError, timeout } from 'rxjs';

import { CorrelationContext, CustomerContext, type RpcEnvelope, UserContext } from '../context';
import { ServiceUnavailableException } from '../exceptions';
import { generateUuid, mapRpcErrorToServiceException } from '../utils';

export abstract class AbstractProxy {
  protected readonly client: ClientProxy;
  protected readonly logger: Logger;

  constructor(
    host: string,
    port: number,
    private readonly serviceName: string,
  ) {
    this.logger = new Logger(serviceName);
    this.client = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: { host, port },
    });
  }

  async request<Req, Res>(endpoint: string, payload?: Req): Promise<Res> {
    const envelope: RpcEnvelope<Req> = {
      data: payload ?? undefined,
      correlationId: CorrelationContext.getCorrelationId() ?? generateUuid(),
      customer: CustomerContext.get(),
      user: UserContext.get(),
    };

    return firstValueFrom(
      this.client.send<Res>({ cmd: endpoint }, envelope).pipe(
        defaultIfEmpty(undefined as unknown as Res),
        timeout(5000),
        catchError((err) => {
          const serviceException = mapRpcErrorToServiceException(err);
          if (serviceException) {
            return throwError(() => serviceException);
          }

          this.logger.error(`Failed to request [${endpoint}]:`, err);
          return throwError(() => new ServiceUnavailableException(this.serviceName));
        }),
      ),
    );
  }

  async emit<Req>(event: string, payload?: Req): Promise<void> {
    const envelope: RpcEnvelope<Req> = {
      data: payload ?? undefined,
      correlationId: CorrelationContext.getCorrelationId() ?? generateUuid(),
      customer: CustomerContext.get(),
      user: UserContext.get(),
    };

    await firstValueFrom(
      this.client.emit<void, RpcEnvelope<Req>>(event, envelope).pipe(
        timeout(3000),
        catchError((err) => {
          this.logger.error(`Failed to emit event [${event}]:`, err);
          return throwError(() => new ServiceUnavailableException(this.serviceName));
        }),
      ),
    );
  }
}
