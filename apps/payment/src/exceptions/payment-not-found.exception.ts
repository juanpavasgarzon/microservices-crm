import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class PaymentNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_003',
      title: 'Payment Not Found',
      subdomain: 'payment',
      description: 'No payment was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
