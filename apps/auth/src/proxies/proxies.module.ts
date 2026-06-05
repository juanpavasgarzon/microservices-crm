import { Global, Module } from '@nestjs/common';

import { CrmProxy } from './crm.proxy';
import { NotificationProxy } from './notification.proxy';
import { PaymentProxy } from './payment.proxy';

@Global()
@Module({
  providers: [CrmProxy, NotificationProxy, PaymentProxy],
  exports: [CrmProxy, NotificationProxy, PaymentProxy],
})
export class ProxiesModule {}
