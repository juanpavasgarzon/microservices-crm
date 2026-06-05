import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class NotificationDeliveryFailedException extends ServiceException {
  constructor() {
    super({
      code: 'NTF_001',
      title: 'Notification Delivery Failed',
      subdomain: 'notification',
      description: 'The notification could not be delivered to the recipient',
      httpCode: 422,
      type: ServiceExceptionType.BUSINESS_RULE,
    });
  }
}
