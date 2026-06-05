import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class UnauthorizedException extends ServiceException {
  constructor() {
    super({
      code: 'PAY_006',
      title: 'Unauthorized',
      subdomain: 'payment',
      description: 'Customer context is required to access this resource',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
