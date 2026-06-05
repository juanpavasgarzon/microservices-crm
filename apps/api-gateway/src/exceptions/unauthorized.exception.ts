import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class UnauthorizedException extends ServiceException {
  constructor() {
    super({
      code: 'GATEWAY_001',
      title: 'Unauthorized',
      subdomain: 'gateway',
      description: 'Authentication is required to access this resource',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
