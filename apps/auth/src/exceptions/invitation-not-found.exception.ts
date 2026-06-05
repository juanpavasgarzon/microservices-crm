import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class InvitationNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_008',
      title: 'Invitation Not Found',
      subdomain: 'auth',
      description: 'No pending invitation was found with the provided token',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
