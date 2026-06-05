import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { buildLoggerOptions, CorrelationMiddleware, LoggingMiddleware } from '@libs/common-core';

import { AppModule } from './app/app.module';
import appConfig from './config/app.config';
import loggerConfig, { LoggerConfig } from './config/logger.config';
import redisConfig from './config/redis.config';
import servicesConfig from './config/services.config';
import { validationSchema } from './config/validation.schema';
import { AuthenticationMiddleware } from './context/authentication.middleware';
import { ContextModule } from './context/context.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/api-gateway/.env.local'],
      validationSchema,
      load: [appConfig, servicesConfig, loggerConfig, redisConfig],
    }),
    LoggerModule.forRootAsync({
      inject: [loggerConfig.KEY],
      useFactory: (config: LoggerConfig) =>
        buildLoggerOptions({
          serviceName: 'api-gateway',
          lokiHost: config.lokiHost,
          nodeEnv: config.nodeEnv,
        }),
    }),
    RedisModule,
    AppModule,
    ContextModule,
  ],
})
export class ApiGatewayModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(CorrelationMiddleware, LoggingMiddleware, AuthenticationMiddleware)
      .forRoutes({ path: '*path', method: RequestMethod.ALL });
  }
}
