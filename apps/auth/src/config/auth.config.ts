import { registerAs } from '@nestjs/config';

export interface AuthConfig {
  verificationTokenExpiryHours: number;
  appUrl: string;
  jwtSecret: string;
}

export default registerAs(
  'auth',
  (): AuthConfig => ({
    verificationTokenExpiryHours: parseInt(process.env.VERIFICATION_TOKEN_EXPIRY_HOURS ?? '72'),
    appUrl: process.env.APP_URL ?? 'https://app.microservices-crm.com',
    jwtSecret: process.env.JWT_SECRET ?? 'change-me-in-production',
  }),
);
