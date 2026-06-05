import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class InvalidCredentialsException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_001',
      title: 'Invalid Credentials',
      subdomain: 'auth',
      description: 'The provided email or password is incorrect',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
