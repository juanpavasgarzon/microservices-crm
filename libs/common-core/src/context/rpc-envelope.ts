import type { CustomerPayload } from './customer.context';
import type { UserPayload } from './user.context';

export interface RpcEnvelope<T> {
  data?: T;
  correlationId: string;
  customer?: CustomerPayload;
  user?: UserPayload;
}
