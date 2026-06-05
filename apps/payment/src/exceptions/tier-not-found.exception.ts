import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class TierNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_001',
      title: 'Tier Not Found',
      subdomain: 'payment',
      description: 'No default tier was found. Please seed the tiers table.',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
