import { registerAs } from '@nestjs/config';

export interface AppConfig {
  port: number;
  corsOrigins: string[];
  nodeEnv: string;
  tokenCacheTtlSeconds: number;
}

export default registerAs(
  'app',
  (): AppConfig => ({
    port: parseInt(process.env.PORT ?? '3000'),
    corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(','),
    nodeEnv: process.env.NODE_ENV ?? 'development',
    tokenCacheTtlSeconds: parseInt(process.env.TOKEN_CACHE_TTL_SECONDS ?? '60'),
  }),
);
