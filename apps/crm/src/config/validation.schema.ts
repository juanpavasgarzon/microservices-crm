import * as Joi from 'joi';

export const validationSchema = Joi.object({
  HOST: Joi.string().default('0.0.0.0'),
  PORT: Joi.number().required(),
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().required(),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),
  TENANT_HEADER: Joi.string().default('x-tenant-id'),
  TENANT_POOL_MAX_TENANTS: Joi.number().default(200),
  TENANT_POOL_MIN_CONNECTIONS: Joi.number().default(2),
  TENANT_POOL_MAX_CONNECTIONS: Joi.number().default(10),
  LOKI_HOST: Joi.string().default('http://localhost:3100'),

  REDIS_HOST: Joi.string().default('localhost'),
  REDIS_PORT: Joi.number().default(6379),
  PAYMENT_HOST: Joi.string().default('0.0.0.0'),
  PAYMENT_PORT: Joi.number().default(3006),
});
