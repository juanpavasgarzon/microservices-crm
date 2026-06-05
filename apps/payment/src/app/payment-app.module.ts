import { Module } from '@nestjs/common';

import { SubscriptionModule } from './subscription/subscription.module';
import { TierLimitModule } from './tier-limit/tier-limit.module';

@Module({
  imports: [SubscriptionModule, TierLimitModule],
})
export class PaymentAppModule {}
