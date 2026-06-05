import { registerAs } from '@nestjs/config';

export interface LoggerConfig {
  lokiHost: string;
  nodeEnv: string;
}

export default registerAs(
  'logger',
  (): LoggerConfig => ({
    lokiHost: process.env.LOKI_HOST ?? 'http://localhost:3100',
    nodeEnv: process.env.NODE_ENV ?? 'development',
  }),
);
