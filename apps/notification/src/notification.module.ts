import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { buildLoggerOptions } from '@libs/common-core';

import { NotificationAppModule } from './app/notification-app.module';
import databaseConfig from './config/database.config';
import loggerConfig, { LoggerConfig } from './config/logger.config';
import mailerConfig from './config/mailer.config';
import tcpConfig from './config/tcp.config';
import { validationSchema } from './config/validation.schema';
import { DatabaseModule } from './database/database.module';
import { MailerModule } from './mailer/mailer.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/notification/.env.local'],
      validationSchema,
      load: [tcpConfig, databaseConfig, mailerConfig, loggerConfig],
    }),
    LoggerModule.forRootAsync({
      inject: [loggerConfig.KEY],
      useFactory: (config: LoggerConfig) =>
        buildLoggerOptions({
          serviceName: 'notification',
          lokiHost: config.lokiHost,
          nodeEnv: config.nodeEnv,
        }),
    }),
    DatabaseModule,
    MailerModule,
    NotificationAppModule,
  ],
})
export class NotificationModule {}
