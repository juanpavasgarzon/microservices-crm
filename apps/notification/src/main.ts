import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { MicroserviceOptions } from '@nestjs/microservices';
import { Transport } from '@nestjs/microservices';
import { Logger } from 'nestjs-pino';

import { AllRpcExceptionsFilter, RpcContextInterceptor, RpcLoggingInterceptor } from '@libs/common-core';

import { NotificationModule } from './notification.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(NotificationModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.HOST,
      port: parseInt(process.env.PORT),
    },
    bufferLogs: true,
  });

  const logger = app.get(Logger);
  app.useLogger(logger);

  const validationPipe = new ValidationPipe({
    whitelist: true,
    transform: true,
    transformOptions: { enableImplicitConversion: true },
  });
  const exceptionFilter = new AllRpcExceptionsFilter();
  const contextInterceptor = new RpcContextInterceptor();
  const loggingInterceptor = new RpcLoggingInterceptor();

  app.useGlobalPipes(validationPipe);
  app.useGlobalFilters(exceptionFilter);
  app.useGlobalInterceptors(contextInterceptor, loggingInterceptor);

  await app.listen();

  logger.log(`🚀 NotificationModule listening on port ${process.env.PORT}`, 'Bootstrap');
}

void bootstrap();
