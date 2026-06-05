import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class CustomFieldValidationException extends ServiceException {
  constructor(description: string) {
    super({
      code: 'CRM_014',
      title: 'Custom Field Validation Failed',
      subdomain: 'crm',
      description,
      httpCode: 400,
      type: ServiceExceptionType.VALIDATION,
    });
  }
}
