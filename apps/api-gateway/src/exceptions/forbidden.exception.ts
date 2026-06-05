import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ForbiddenException extends ServiceException {
  constructor() {
    super({
      code: 'GATEWAY_002',
      title: 'Forbidden',
      subdomain: 'gateway',
      description: 'You do not have permission to access this resource',
      httpCode: 403,
      type: ServiceExceptionType.AUTHORIZATION,
    });
  }
}
