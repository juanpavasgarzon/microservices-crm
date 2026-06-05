import { CustomerContext, type CustomerPayload } from './customer.context';
import { UserContext, type UserPayload } from './user.context';

export interface ContextPayloads {
  customer?: CustomerPayload;
  user?: UserPayload;
}

export function runWithContexts(payloads: ContextPayloads, callback: () => void): void {
  const customer = payloads.customer;
  const user = payloads.user;

  if (customer) {
    CustomerContext.run(customer, () => {
      if (user) {
        UserContext.run(user, callback);
      } else {
        callback();
      }
    });
    return;
  }

  if (user) {
    UserContext.run(user, callback);
    return;
  }

  callback();
}
