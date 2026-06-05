import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class UnauthorizedException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_005',
      title: 'Unauthorized',
      subdomain: 'crm',
      description: 'Customer context is required to access this resource',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
