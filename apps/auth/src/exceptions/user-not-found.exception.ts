import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class UserNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_003',
      title: 'User Not Found',
      subdomain: 'auth',
      description: 'No user was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
