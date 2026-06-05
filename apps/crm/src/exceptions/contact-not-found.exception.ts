import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ContactNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_001',
      title: 'Contact Not Found',
      subdomain: 'crm',
      description: 'No contact was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
