import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class SuppressionListNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_008',
      title: 'Suppression List Not Found',
      subdomain: 'crm',
      description: 'No suppression list was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
