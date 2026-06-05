import { registerAs } from '@nestjs/config';

export interface ServiceEndpoint {
  host: string;
  port: number;
}

export interface AuthServicesConfig {
  payment: ServiceEndpoint;
  notification: ServiceEndpoint;
  crm: ServiceEndpoint;
}

export default registerAs(
  'authServices',
  (): AuthServicesConfig => ({
    payment: {
      host: process.env.PAYMENT_HOST ?? '0.0.0.0',
      port: parseInt(process.env.PAYMENT_PORT ?? '3006'),
    },
    notification: {
      host: process.env.NOTIFICATION_HOST ?? '0.0.0.0',
      port: parseInt(process.env.NOTIFICATION_PORT ?? '3008'),
    },
    crm: {
      host: process.env.CRM_HOST ?? '0.0.0.0',
      port: parseInt(process.env.CRM_PORT ?? '3003'),
    },
  }),
);
