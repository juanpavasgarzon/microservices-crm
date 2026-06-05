import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class InvalidRoleAssignmentException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_013',
      title: 'Invalid Role Assignment',
      subdomain: 'auth',
      description: 'You are not allowed to assign this role to an invited user',
      httpCode: 403,
      type: ServiceExceptionType.AUTHORIZATION,
    });
  }
}
