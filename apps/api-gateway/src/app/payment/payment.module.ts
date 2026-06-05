import { Module } from '@nestjs/common';

import { SubscriptionController } from './controllers/subscription.controller';
import { PaymentProxy } from './payment.proxy';

@Module({
  controllers: [SubscriptionController],
  providers: [PaymentProxy],
  exports: [PaymentProxy],
})
export class PaymentModule {}
