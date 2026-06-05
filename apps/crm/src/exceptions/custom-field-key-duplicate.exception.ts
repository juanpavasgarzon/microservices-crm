import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class CustomFieldKeyDuplicateException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_013',
      title: 'Custom Field Key Duplicate',
      subdomain: 'crm',
      description: 'A custom field with this key already exists for the entity type',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
