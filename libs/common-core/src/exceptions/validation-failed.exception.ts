import { ServiceException } from './service.exception';
import { ServiceExceptionType } from './service-exception.type';

export class ValidationFailedException extends ServiceException {
  constructor(description: string) {
    super({
      code: 'COMMON_001',
      title: 'Validation Failed',
      subdomain: 'common',
      description,
      httpCode: 400,
      type: ServiceExceptionType.VALIDATION,
    });
  }
}
