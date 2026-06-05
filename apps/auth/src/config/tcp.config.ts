import { registerAs } from '@nestjs/config';

export interface TcpConfig {
  host: string;
  port: number;
}

export default registerAs(
  'tcp',
  (): TcpConfig => ({
    host: process.env.HOST ?? '0.0.0.0',
    port: parseInt(process.env.PORT ?? '3001'),
  }),
);
