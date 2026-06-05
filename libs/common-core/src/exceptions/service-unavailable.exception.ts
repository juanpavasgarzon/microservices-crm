import { ServiceException } from './service.exception';
import { ServiceExceptionType } from './service-exception.type';

export class ServiceUnavailableException extends ServiceException {
  constructor(serviceName: string) {
    super({
      code: 'GATEWAY_001',
      title: 'Service unavailable',
      subdomain: 'gateway',
      description: `The service ${serviceName} is currently unavailable`,
      httpCode: 502,
      type: ServiceExceptionType.EXTERNAL_SERVICE,
    });
  }
}
