import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SubscriptionEntity } from '../entities/subscription.entity';

@Injectable()
export class SubscriptionRepository {
  constructor(
    @InjectRepository(SubscriptionEntity)
    private readonly repository: Repository<SubscriptionEntity>,
  ) {}

  async findByCustomerId(customerId: string): Promise<SubscriptionEntity | null> {
    return this.repository.findOne({ where: { customerId } });
  }

  async save(subscription: SubscriptionEntity): Promise<SubscriptionEntity> {
    return this.repository.save(subscription);
  }
}
