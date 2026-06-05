import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ApiKeyRevokedException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_015',
      title: 'API Key Revoked',
      subdomain: 'auth',
      description: 'The API key has been revoked',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
