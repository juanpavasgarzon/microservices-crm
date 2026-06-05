import * as Joi from 'joi';

export const validationSchema = Joi.object({
  HOST: Joi.string().default('0.0.0.0'),
  PORT: Joi.number().required(),
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().required(),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),
  LOKI_HOST: Joi.string().default('http://localhost:3100'),
  PAYMENT_HOST: Joi.string().default('0.0.0.0'),
  PAYMENT_PORT: Joi.number().default(3006),
  NOTIFICATION_HOST: Joi.string().default('0.0.0.0'),
  NOTIFICATION_PORT: Joi.number().default(3008),
  VERIFICATION_TOKEN_EXPIRY_HOURS: Joi.number().default(72),
  APP_URL: Joi.string().default('https://app.microservices-crm.com'),
  JWT_SECRET: Joi.string().required(),
  CRM_HOST: Joi.string().default('0.0.0.0'),
  CRM_PORT: Joi.number().default(3003),
});
