import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class UnsupportedAuthSchemeException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_011',
      title: 'Unsupported Auth Scheme',
      subdomain: 'auth',
      description: 'The provided authentication scheme is not supported',
      httpCode: 401,
      type: ServiceExceptionType.AUTHENTICATION,
    });
  }
}
