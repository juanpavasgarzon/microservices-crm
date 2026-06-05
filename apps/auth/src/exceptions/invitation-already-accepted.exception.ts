import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class InvitationAlreadyAcceptedException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_010',
      title: 'Invitation Already Accepted',
      subdomain: 'auth',
      description: 'This invitation has already been accepted',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
