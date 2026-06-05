import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class CustomFieldImmutablePropertyException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_015',
      title: 'Custom Field Immutable Property',
      subdomain: 'crm',
      description: 'The key, type, and entity type of a custom field cannot be changed',
      httpCode: 400,
      type: ServiceExceptionType.VALIDATION,
    });
  }
}
