import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class CompanyNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_007',
      title: 'Company Not Found',
      subdomain: 'crm',
      description: 'No company was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
