import { registerAs } from '@nestjs/config';

export interface ServiceEndpoint {
  host: string;
  port: number;
}

export interface ServicesConfig {
  auth: ServiceEndpoint;
  backOffice: ServiceEndpoint;
  crm: ServiceEndpoint;
  payment: ServiceEndpoint;
  notification: ServiceEndpoint;
}

export default registerAs(
  'services',
  (): ServicesConfig => ({
    auth: {
      host: process.env.AUTH_HOST ?? '0.0.0.0',
      port: parseInt(process.env.AUTH_PORT ?? '3001'),
    },
    backOffice: {
      host: process.env.BACK_OFFICE_HOST ?? '0.0.0.0',
      port: parseInt(process.env.BACK_OFFICE_PORT ?? '3002'),
    },
    crm: {
      host: process.env.CRM_HOST ?? '0.0.0.0',
      port: parseInt(process.env.CRM_PORT ?? '3003'),
    },
    payment: {
      host: process.env.PAYMENT_HOST ?? '0.0.0.0',
      port: parseInt(process.env.PAYMENT_PORT ?? '3006'),
    },
    notification: {
      host: process.env.NOTIFICATION_HOST ?? '0.0.0.0',
      port: parseInt(process.env.NOTIFICATION_PORT ?? '3008'),
    },
  }),
);
