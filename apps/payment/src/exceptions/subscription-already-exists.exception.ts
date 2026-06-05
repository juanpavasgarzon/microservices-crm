import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class SubscriptionAlreadyExistsException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_004',
      title: 'Subscription Already Exists',
      subdomain: 'payment',
      description: 'This customer already has an active subscription',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
