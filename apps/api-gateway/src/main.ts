import { ValidationPipe } from '@nestjs/common';
import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import compression from 'compression';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';
import { NestExpressApplication } from '@nestjs/platform-express';

import { AllHttpExceptionsFilter, HttpContextInterceptor } from '@libs/common-core';

import { ApiGatewayModule } from './api-gateway.module';
import type { AppConfig } from './config/app.config';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestExpressApplication>(ApiGatewayModule, { bufferLogs: true });

  const logger = app.get(Logger);
  app.useLogger(logger);

  const configService = app.get(ConfigService);
  const appConfig = configService.getOrThrow<AppConfig>('app');

  const corsOptions: CorsOptions = {
    origin: appConfig.corsOrigins,
    credentials: true,
  };

  const validationPipe = new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
    transformOptions: { enableImplicitConversion: true },
  });
  const exceptionFilter = new AllHttpExceptionsFilter();
  const httpContextInterceptor = new HttpContextInterceptor();

  app.use(helmet());
  app.use(compression());
  app.enableCors(corsOptions);
  app.set('query parser', 'extended');
  app.setGlobalPrefix('api');
  app.useGlobalPipes(validationPipe);
  app.useGlobalFilters(exceptionFilter);
  app.useGlobalInterceptors(httpContextInterceptor);

  if (appConfig.nodeEnv !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Microservices CRM API')
      .setDescription('API for the Microservices CRM platform')
      .setVersion('1.0')
      .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' })
      .addApiKey({ type: 'apiKey', in: 'header', name: 'X-Api-Key', description: 'API key for bot integrations' })
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
  }

  app.enableShutdownHooks();
  await app.listen(appConfig.port);

  logger.log(`🚀 API Gateway running on port ${appConfig.port}`, 'Bootstrap');
}

void bootstrap();
