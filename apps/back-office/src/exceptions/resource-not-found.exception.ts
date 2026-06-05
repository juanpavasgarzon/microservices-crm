import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ResourceNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'BOF_001',
      title: 'Resource Not Found',
      subdomain: 'back-office',
      description: 'The requested resource was not found',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
