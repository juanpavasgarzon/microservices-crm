import { Global, Inject, Logger, Module, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

import redisConfig, { RedisConfig } from '../config/redis.config';

export const REDIS_CLIENT = 'REDIS_CLIENT';

@Global()
@Module({
  providers: [
    {
      provide: REDIS_CLIENT,
      inject: [redisConfig.KEY],
      useFactory: (config: RedisConfig): Redis => {
        const logger = new Logger('RedisModule');
        const client = new Redis({ host: config.host, port: config.port });
        client.on('error', (err: Error) => logger.error(`Redis error: ${err.message}`));
        client.on('connect', () => logger.log(`Redis connected at ${config.host}:${config.port}`));
        return client;
      },
    },
  ],
  exports: [REDIS_CLIENT],
})
export class RedisModule implements OnModuleDestroy {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  async onModuleDestroy(): Promise<void> {
    await this.redis.quit();
  }
}
