import { Controller, Get, Inject } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { HealthCheck, HealthCheckService, MicroserviceHealthIndicator, MemoryHealthIndicator } from '@nestjs/terminus';
import { Transport } from '@nestjs/microservices';

import servicesConfig, { ServicesConfig } from '../../config/services.config';
import { Public } from '../../decorators/public.decorator';
import { RedisHealthIndicator } from './indicators/redis.health-indicator';

@Public()
@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly microservice: MicroserviceHealthIndicator,
    private readonly memory: MemoryHealthIndicator,
    private readonly redisIndicator: RedisHealthIndicator,
    @Inject(servicesConfig.KEY) private readonly services: ServicesConfig,
  ) {}

  @Get()
  @HealthCheck()
  @ApiResponse({ status: 200, description: 'All systems operational' })
  @ApiResponse({ status: 503, description: 'One or more services degraded' })
  check() {
    return this.health.check([
      () => this.redisIndicator.isHealthy('redis'),

      () =>
        this.microservice.pingCheck('auth', {
          transport: Transport.TCP,
          options: { host: this.services.auth.host, port: this.services.auth.port },
        }),
      () =>
        this.microservice.pingCheck('back-office', {
          transport: Transport.TCP,
          options: { host: this.services.backOffice.host, port: this.services.backOffice.port },
        }),
      () =>
        this.microservice.pingCheck('crm', {
          transport: Transport.TCP,
          options: { host: this.services.crm.host, port: this.services.crm.port },
        }),
      () =>
        this.microservice.pingCheck('payment', {
          transport: Transport.TCP,
          options: { host: this.services.payment.host, port: this.services.payment.port },
        }),
      () =>
        this.microservice.pingCheck('notification', {
          transport: Transport.TCP,
          options: { host: this.services.notification.host, port: this.services.notification.port },
        }),

      () => this.memory.checkHeap('memory_heap', 512 * 1024 * 1024),
    ]);
  }
}
