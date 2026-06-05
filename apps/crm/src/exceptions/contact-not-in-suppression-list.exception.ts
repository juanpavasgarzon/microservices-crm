import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class ContactNotInSuppressionListException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_011',
      title: 'Contact Not In Suppression List',
      subdomain: 'crm',
      description: 'One or more contacts are not in this suppression list',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
