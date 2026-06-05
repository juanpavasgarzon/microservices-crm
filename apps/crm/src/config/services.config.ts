import { registerAs } from '@nestjs/config';

export interface ServiceEndpoint {
  host: string;
  port: number;
}

export interface CrmServicesConfig {
  payment: ServiceEndpoint;
}

export default registerAs(
  'crmServices',
  (): CrmServicesConfig => ({
    payment: {
      host: process.env.PAYMENT_HOST ?? '0.0.0.0',
      port: parseInt(process.env.PAYMENT_PORT ?? '3006'),
    },
  }),
);
