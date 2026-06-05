import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { buildLoggerOptions } from '@libs/common-core';

import databaseConfig from './config/database.config';
import loggerConfig, { LoggerConfig } from './config/logger.config';
import tcpConfig from './config/tcp.config';
import { validationSchema } from './config/validation.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/back-office/.env.local'],
      validationSchema,
      load: [tcpConfig, databaseConfig, loggerConfig],
    }),
    LoggerModule.forRootAsync({
      inject: [loggerConfig.KEY],
      useFactory: (config: LoggerConfig) =>
        buildLoggerOptions({
          serviceName: 'back-office',
          lokiHost: config.lokiHost,
          nodeEnv: config.nodeEnv,
        }),
    }),
  ],
})
export class BackOfficeModule {}
