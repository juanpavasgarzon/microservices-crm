import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class InvitationExpiredException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_009',
      title: 'Invitation Expired',
      subdomain: 'auth',
      description: 'This invitation has expired and is no longer valid',
      httpCode: 410,
      type: ServiceExceptionType.BUSINESS_RULE,
    });
  }
}
