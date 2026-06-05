import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class TokenExpiredException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_002',
      title: 'Token Expired',
      subdomain: 'auth',
      description: 'The authentication token has expired',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
