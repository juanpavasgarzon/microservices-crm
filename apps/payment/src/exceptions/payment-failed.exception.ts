import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class PaymentFailedException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_001',
      title: 'Payment Failed',
      subdomain: 'payment',
      description: 'The payment could not be processed',
      httpCode: 422,
      type: ServiceExceptionType.BUSINESS_RULE,
    });
  }
}
