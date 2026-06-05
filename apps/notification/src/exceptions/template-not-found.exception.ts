import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class TemplateNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'NTF_002',
      title: 'Template Not Found',
      subdomain: 'notification',
      description: 'No notification template was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
