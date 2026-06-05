import { Module } from '@nestjs/common';

import { SubscriptionController } from './controllers/subscription.controller';
import { AssignFreeSubscriptionUseCase } from './use-cases/assign-free-subscription.use-case';
import { GetSubscriptionUseCase } from './use-cases/get-subscription.use-case';

@Module({
  controllers: [SubscriptionController],
  providers: [AssignFreeSubscriptionUseCase, GetSubscriptionUseCase],
})
export class SubscriptionModule {}
