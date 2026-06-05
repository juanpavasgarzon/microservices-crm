import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class UserNotPendingException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_007',
      title: 'User Not Pending',
      subdomain: 'auth',
      description: 'This user account is not in pending confirmation status',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
