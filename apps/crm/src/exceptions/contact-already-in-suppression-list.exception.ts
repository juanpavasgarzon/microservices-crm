import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ContactAlreadyInSuppressionListException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_010',
      title: 'Contact Already In Suppression List',
      subdomain: 'crm',
      description: 'One or more contacts are already in this suppression list',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
