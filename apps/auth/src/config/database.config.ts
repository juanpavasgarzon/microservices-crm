import { registerAs } from '@nestjs/config';

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  name: string;
  poolMin: number;
  poolMax: number;
}

export default registerAs(
  'database',
  (): DatabaseConfig => ({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
    poolMin: parseInt(process.env.DB_POOL_MIN ?? '2'),
    poolMax: parseInt(process.env.DB_POOL_MAX ?? '20'),
  }),
);
