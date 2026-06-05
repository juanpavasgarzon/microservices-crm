import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ApiKeyExpiredException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_016',
      title: 'API Key Expired',
      subdomain: 'auth',
      description: 'The API key has expired',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
