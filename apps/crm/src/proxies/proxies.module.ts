import { Global, Module } from '@nestjs/common';

import { PaymentProxy } from './payment.proxy';

@Global()
@Module({
  providers: [PaymentProxy],
  exports: [PaymentProxy],
})
export class ProxiesModule {}
