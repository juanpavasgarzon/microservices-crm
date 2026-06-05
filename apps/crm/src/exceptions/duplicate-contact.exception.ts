import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class DuplicateContactException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_002',
      title: 'Duplicate Contact',
      subdomain: 'crm',
      description: 'A contact with this information already exists',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
