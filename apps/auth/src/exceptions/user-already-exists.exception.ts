import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class UserAlreadyExistsException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_004',
      title: 'User Already Exists',
      subdomain: 'auth',
      description: 'A user with this email address already exists',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
