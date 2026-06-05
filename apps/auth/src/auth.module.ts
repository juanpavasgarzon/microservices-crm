import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { buildLoggerOptions } from '@libs/common-core';

import { AuthAppModule } from './app/auth-app.module';
import authConfig from './config/auth.config';
import databaseConfig from './config/database.config';
import loggerConfig, { LoggerConfig } from './config/logger.config';
import servicesConfig from './config/services.config';
import tcpConfig from './config/tcp.config';
import { validationSchema } from './config/validation.schema';
import { DatabaseModule } from './database/database.module';
import { ProxiesModule } from './proxies/proxies.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/auth/.env.local'],
      validationSchema,
      load: [tcpConfig, databaseConfig, loggerConfig, servicesConfig, authConfig],
    }),
    LoggerModule.forRootAsync({
      inject: [loggerConfig.KEY],
      useFactory: (config: LoggerConfig) =>
        buildLoggerOptions({
          serviceName: 'auth',
          lokiHost: config.lokiHost,
          nodeEnv: config.nodeEnv,
        }),
    }),
    DatabaseModule,
    ProxiesModule,
    AuthAppModule,
  ],
})
export class AuthModule {}
