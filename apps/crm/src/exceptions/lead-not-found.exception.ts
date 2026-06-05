import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class LeadNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_003',
      title: 'Lead Not Found',
      subdomain: 'crm',
      description: 'No lead was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
