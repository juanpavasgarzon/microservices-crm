import * as Joi from 'joi';

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().default(3000),
  CORS_ORIGINS: Joi.string().default('http://localhost:3000'),

  AUTH_HOST: Joi.string().default('0.0.0.0'),
  AUTH_PORT: Joi.number().default(3001),

  BACK_OFFICE_HOST: Joi.string().default('0.0.0.0'),
  BACK_OFFICE_PORT: Joi.number().default(3002),

  CRM_HOST: Joi.string().default('0.0.0.0'),
  CRM_PORT: Joi.number().default(3003),

  PAYMENT_HOST: Joi.string().default('0.0.0.0'),
  PAYMENT_PORT: Joi.number().default(3006),

  NOTIFICATION_HOST: Joi.string().default('0.0.0.0'),
  NOTIFICATION_PORT: Joi.number().default(3008),

  LOKI_HOST: Joi.string().default('http://localhost:3100'),

  TOKEN_CACHE_TTL_SECONDS: Joi.number().default(60),

  REDIS_HOST: Joi.string().default('localhost'),
  REDIS_PORT: Joi.number().default(6379),
});
