import { Inject, Injectable } from '@nestjs/common';
import { createHash } from 'crypto';
import Redis from 'ioredis';

import { AuthScheme } from '@libs/common-enum';
import { AuthenticateResponse } from '@libs/common-response';

import appConfig, { AppConfig } from '../config/app.config';
import { REDIS_CLIENT } from '../redis/redis.module';

@Injectable()
export class TokenCacheService {
  private readonly ttlMs: number;

  constructor(
    @Inject(appConfig.KEY) config: AppConfig,
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
  ) {
    this.ttlMs = config.tokenCacheTtlSeconds * 1000;
  }

  async get(scheme: AuthScheme, credentials: string): Promise<AuthenticateResponse | null> {
    const raw = await this.redis.get(this.buildKey(scheme, credentials));
    if (!raw) {
      return null;
    }

    return JSON.parse(raw) as AuthenticateResponse;
  }

  async set(scheme: AuthScheme, credentials: string, payload: AuthenticateResponse): Promise<void> {
    const ttlMs = this.resolveTtlMs(payload);
    await this.redis.set(this.buildKey(scheme, credentials), JSON.stringify(payload), 'PX', ttlMs);
  }

  async invalidate(scheme: AuthScheme, credentials: string): Promise<void> {
    await this.redis.del(this.buildKey(scheme, credentials));
  }

  async markApiKeyRevoked(apiKeyId: string): Promise<void> {
    const revokedKey = this.buildRevokedApiKeyKey(apiKeyId);
    await this.redis.set(revokedKey, '1', 'EX', 60 * 60 * 24 * 7);
  }

  async isApiKeyRevoked(apiKeyId: string): Promise<boolean> {
    const revokedKey = this.buildRevokedApiKeyKey(apiKeyId);
    const value = await this.redis.get(revokedKey);
    return value !== null;
  }

  private buildRevokedApiKeyKey(apiKeyId: string): string {
    return `gateway:revoked-api-key:${apiKeyId}`;
  }

  private resolveTtlMs(payload: AuthenticateResponse): number {
    if (payload.expiresAt) {
      const tokenTtlMs = payload.expiresAt * 1000 - Date.now();
      if (tokenTtlMs > 0) {
        return Math.min(tokenTtlMs, this.ttlMs);
      }
    }

    return this.ttlMs;
  }

  private buildKey(scheme: AuthScheme, credentials: string): string {
    const hash = createHash('sha256').update(`${scheme}:${credentials}`).digest('hex');
    return `gateway:token:${hash}`;
  }
}
