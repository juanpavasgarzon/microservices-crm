import type { Request } from 'express';

import type { CustomerPayload } from './customer.context';
import type { UserPayload } from './user.context';

/**
 * HTTP request after edge middleware attaches tracing and identity.
 * CorrelationMiddleware sets correlationId; auth middleware sets user/customer payloads.
 * HttpContextInterceptor hydrates ALS from these fields (same role as RpcEnvelope over TCP).
 */
export interface HttpContextRequest extends Request {
  correlationId?: string;
  userPayload?: UserPayload;
  customerPayload?: CustomerPayload;
  authScheme?: 'bearer' | 'api_key';
  apiKeyId?: string;
}
