import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { buildLoggerOptions } from '@libs/common-core';

import { PaymentAppModule } from './app/payment-app.module';
import databaseConfig from './config/database.config';
import loggerConfig, { LoggerConfig } from './config/logger.config';
import tcpConfig from './config/tcp.config';
import { validationSchema } from './config/validation.schema';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/payment/.env.local'],
      validationSchema,
      load: [tcpConfig, databaseConfig, loggerConfig],
    }),
    LoggerModule.forRootAsync({
      inject: [loggerConfig.KEY],
      useFactory: (config: LoggerConfig) =>
        buildLoggerOptions({
          serviceName: 'payment',
          lokiHost: config.lokiHost,
          nodeEnv: config.nodeEnv,
        }),
    }),
    DatabaseModule,
    PaymentAppModule,
  ],
})
export class PaymentModule {}
