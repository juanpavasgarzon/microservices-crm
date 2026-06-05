import { Injectable } from '@nestjs/common';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { SubscriptionResponse } from '@libs/common-response';

import { SubscriptionRepository } from '../../../database/repositories/subscription.repository';
import { SubscriptionNotFoundException } from '../../../exceptions/subscription-not-found.exception';
import { UnauthorizedException } from '../../../exceptions/unauthorized.exception';

@Injectable()
export class GetSubscriptionUseCase implements IUseCase<void, SubscriptionResponse> {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute(): Promise<SubscriptionResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      throw new UnauthorizedException();
    }
    const subscription = await this.subscriptionRepository.findByCustomerId(customer.id);

    if (!subscription) {
      throw new SubscriptionNotFoundException();
    }

    return {
      subscriptionId: subscription.id,
      customerId: subscription.customerId,
      tierId: subscription.tierId,
      tierName: subscription.tier.name,
      status: subscription.status,
      startedAt: subscription.startedAt,
      endsAt: subscription.endsAt,
      tierLimits: subscription.tier.limits.map((limit) => ({
        key: limit.key,
        value: limit.value,
      })),
    };
  }
}
