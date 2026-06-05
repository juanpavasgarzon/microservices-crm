import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class InsufficientFundsException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_002',
      title: 'Insufficient Funds',
      subdomain: 'payment',
      description: 'The account does not have sufficient funds for this transaction',
      httpCode: 422,
      type: ServiceExceptionType.BUSINESS_RULE,
    });
  }
}
