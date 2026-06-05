import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class AccessDeniedException extends ServiceException {
  constructor() {
    super({
      code: 'BOF_002',
      title: 'Access Denied',
      subdomain: 'back-office',
      description: 'You do not have permission to perform this action',
      httpCode: 403,
      type: ServiceExceptionType.AUTHORIZATION,
    });
  }
}
