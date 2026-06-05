import { Injectable } from '@nestjs/common';

import { generateUuid, IUseCase } from '@libs/common-core';
import { AssignFreeSubscriptionDto } from '@libs/common-dto';
import { SubscriptionStatus } from '@libs/common-enum';
import { SubscriptionResponse } from '@libs/common-response';

import { SubscriptionEntity } from '../../../database/entities/subscription.entity';
import { SubscriptionRepository } from '../../../database/repositories/subscription.repository';
import { TierRepository } from '../../../database/repositories/tier.repository';
import { SubscriptionAlreadyExistsException } from '../../../exceptions/subscription-already-exists.exception';
import { TierNotFoundException } from '../../../exceptions/tier-not-found.exception';

@Injectable()
export class AssignFreeSubscriptionUseCase implements IUseCase<AssignFreeSubscriptionDto, SubscriptionResponse> {
  constructor(
    private readonly tierRepository: TierRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
  ) {}

  async execute(dto: AssignFreeSubscriptionDto): Promise<SubscriptionResponse> {
    const existingSubscription = await this.subscriptionRepository.findByCustomerId(dto.customerId);
    if (existingSubscription) {
      throw new SubscriptionAlreadyExistsException();
    }

    const defaultTier = await this.tierRepository.findDefault();
    if (!defaultTier) {
      throw new TierNotFoundException();
    }

    const subscription = new SubscriptionEntity();
    subscription.id = generateUuid();
    subscription.customerId = dto.customerId;
    subscription.tierId = defaultTier.id;
    subscription.status = SubscriptionStatus.ACTIVE;
    subscription.startedAt = new Date();
    subscription.endsAt = null;

    const savedSubscription = await this.subscriptionRepository.save(subscription);

    return {
      subscriptionId: savedSubscription.id,
      customerId: savedSubscription.customerId,
      tierId: defaultTier.id,
      tierName: defaultTier.name,
      status: savedSubscription.status,
      startedAt: savedSubscription.startedAt,
      endsAt: savedSubscription.endsAt,
      tierLimits: defaultTier.limits.map((limit) => ({
        key: limit.key,
        value: limit.value,
      })),
    };
  }
}
