import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { AssignFreeSubscriptionDto } from '@libs/common-dto';
import { SubscriptionResponse } from '@libs/common-response';

import { AssignFreeSubscriptionUseCase } from '../use-cases/assign-free-subscription.use-case';
import { GetSubscriptionUseCase } from '../use-cases/get-subscription.use-case';

@Controller()
export class SubscriptionController {
  constructor(
    private readonly assignFreeSubscriptionUseCase: AssignFreeSubscriptionUseCase,
    private readonly getSubscriptionUseCase: GetSubscriptionUseCase,
  ) {}

  @MessagePattern({ cmd: 'payment.assign-free-subscription' })
  assignFreeSubscription(@Payload() dto: AssignFreeSubscriptionDto): Promise<SubscriptionResponse> {
    return this.assignFreeSubscriptionUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'payment.get-subscription' })
  getSubscription(): Promise<SubscriptionResponse> {
    return this.getSubscriptionUseCase.execute();
  }
}
