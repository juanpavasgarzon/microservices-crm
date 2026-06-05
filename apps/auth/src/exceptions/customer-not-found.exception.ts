import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class CustomerNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_006',
      title: 'Customer Not Found',
      subdomain: 'auth',
      description: 'No customer was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}
