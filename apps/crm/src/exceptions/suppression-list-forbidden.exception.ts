import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class SuppressionListForbiddenException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_009',
      title: 'Suppression List Forbidden',
      subdomain: 'crm',
      description: 'You do not have access to this suppression list',
      httpCode: 403,
      type: ServiceExceptionType.AUTHORIZATION,
    });
  }
}
