import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class TierLimitExceededException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_007',
      title: 'Tier Limit Exceeded',
      subdomain: 'payment',
      description: 'The operation would exceed the tier limit for this resource. Upgrade your plan to continue.',
      httpCode: 402,
      type: ServiceExceptionType.BUSINESS_RULE,
    });
  }
}
