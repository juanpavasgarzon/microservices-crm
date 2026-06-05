import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class SubscriptionNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_005',
      title: 'Subscription Not Found',
      subdomain: 'payment',
      description: 'No active subscription was found for this customer',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
