import { RequestMethod } from '@nestjs/common';
import type { Params } from 'nestjs-pino';

import { CorrelationContext, CustomerContext, UserContext } from '../context';

import {
  LOG_REDACTED,
  SENSITIVE_LOG_REDACT_PATHS,
  sanitizeForLog,
  serializeRequest,
  serializeResponse,
} from './sanitize-log-data';

export interface LoggerFactoryOptions {
  serviceName: string;
  lokiHost: string;
  nodeEnv: string;
}

export const buildLoggerOptions = (options: LoggerFactoryOptions): Params => {
  const isDevelopment = options.nodeEnv === 'development';

  const consoleTarget = isDevelopment
    ? { target: 'pino-pretty', options: { singleLine: true, colorize: true } }
    : { target: 'pino/file', options: { destination: 1 } };

  const lokiTarget = {
    target: 'pino-loki',
    options: {
      host: options.lokiHost,
      labels: { service_name: options.serviceName },
      batching: true,
      interval: 5,
    },
  };

  return {
    forRoutes: [{ path: '*path', method: RequestMethod.ALL }],
    pinoHttp: {
      level: isDevelopment ? 'debug' : 'info',
      autoLogging: false,
      redact: {
        paths: SENSITIVE_LOG_REDACT_PATHS,
        censor: LOG_REDACTED,
      },
      serializers: {
        req: serializeRequest,
        res: serializeResponse,
      },
      formatters: {
        log(object) {
          return sanitizeForLog(object) as Record<string, unknown>;
        },
      },
      mixin: () => ({
        correlationId: CorrelationContext.getCorrelationId(),
        userId: UserContext.getUserId(),
        customerId: CustomerContext.getCustomerId(),
        service_name: options.serviceName,
      }),
      transport: {
        targets: [consoleTarget, lokiTarget],
      },
    },
  };
};
