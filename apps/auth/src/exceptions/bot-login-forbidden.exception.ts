import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class BotLoginForbiddenException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_017',
      title: 'Bot Login Forbidden',
      subdomain: 'auth',
      description: 'Bot accounts cannot log in with email and password',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
