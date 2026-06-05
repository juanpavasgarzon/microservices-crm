import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class TokenNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_012',
      title: 'Token Not Found',
      subdomain: 'auth',
      description: 'No verification token was found',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
