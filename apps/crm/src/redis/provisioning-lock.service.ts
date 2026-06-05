import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';

import { generateUuid } from '@libs/common-core';

import { REDIS_CLIENT } from './redis.module';

const LOCK_TTL_MS = 30_000;

@Injectable()
export class ProvisioningLockService {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  async acquire(customerId: string): Promise<string | null> {
    const lockValue = generateUuid();
    const key = this.key(customerId);
    const result = await this.redis.set(key, lockValue, 'PX', LOCK_TTL_MS, 'NX');
    return result === 'OK' ? lockValue : null;
  }

  async release(customerId: string, lockValue: string): Promise<void> {
    const key = this.key(customerId);
    const current = await this.redis.get(key);
    if (current === lockValue) {
      await this.redis.del(key);
    }
  }

  private key(customerId: string): string {
    return `crm:provision:lock:${customerId}`;
  }
}
