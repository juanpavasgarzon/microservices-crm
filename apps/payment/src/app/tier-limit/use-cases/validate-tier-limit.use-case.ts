import { Injectable } from '@nestjs/common';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { ValidateTierLimitDto } from '@libs/common-dto';

import { SubscriptionRepository } from '../../../database/repositories/subscription.repository';
import { SubscriptionNotFoundException } from '../../../exceptions/subscription-not-found.exception';
import { TierLimitExceededException } from '../../../exceptions/tier-limit-exceeded.exception';
import { UnauthorizedException } from '../../../exceptions/unauthorized.exception';

@Injectable()
export class ValidateTierLimitUseCase implements IUseCase<ValidateTierLimitDto, void> {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute(dto: ValidateTierLimitDto): Promise<void> {
    const customer = CustomerContext.get();
    if (!customer) {
      throw new UnauthorizedException();
    }

    const subscription = await this.subscriptionRepository.findByCustomerId(customer.id);
    if (!subscription) {
      throw new SubscriptionNotFoundException();
    }

    const tierLimit = subscription.tier.limits.find((limit) => limit.key === dto.limitKey);
    if (!tierLimit) {
      throw new TierLimitExceededException();
    }

    const limit = parseInt(tierLimit.value, 10);
    if (dto.currentUsage >= limit) {
      throw new TierLimitExceededException();
    }
  }
}
