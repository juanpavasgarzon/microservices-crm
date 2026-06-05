import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { buildLoggerOptions } from '@libs/common-core';

import { CrmAppModule } from './app/crm-app.module';
import databaseConfig from './config/database.config';
import loggerConfig, { LoggerConfig } from './config/logger.config';
import redisConfig from './config/redis.config';
import servicesConfig from './config/services.config';
import tcpConfig from './config/tcp.config';
import tenantConfig from './config/tenant.config';
import { validationSchema } from './config/validation.schema';
import { DatabaseModule } from './database/database.module';
import { ProxiesModule } from './proxies/proxies.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/crm/.env.local'],
      validationSchema,
      load: [tcpConfig, databaseConfig, tenantConfig, loggerConfig, redisConfig, servicesConfig],
    }),
    LoggerModule.forRootAsync({
      inject: [loggerConfig.KEY],
      useFactory: (config: LoggerConfig) =>
        buildLoggerOptions({
          serviceName: 'crm',
          lokiHost: config.lokiHost,
          nodeEnv: config.nodeEnv,
        }),
    }),
    DatabaseModule,
    ProxiesModule,
    RedisModule,
    CrmAppModule,
  ],
})
export class CrmModule {}
