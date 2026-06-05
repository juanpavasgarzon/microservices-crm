import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class CustomerAlreadyExistsException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_005',
      title: 'Customer Already Exists',
      subdomain: 'auth',
      description: 'A customer already exists for this email domain',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
