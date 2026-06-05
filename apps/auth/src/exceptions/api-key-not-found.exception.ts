import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ApiKeyNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_014',
      title: 'API Key Not Found',
      subdomain: 'auth',
      description: 'No API key was found with the provided credentials',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
