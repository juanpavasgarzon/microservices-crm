import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class CustomFieldNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_012',
      title: 'Custom Field Not Found',
      subdomain: 'crm',
      description: 'No custom field was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
