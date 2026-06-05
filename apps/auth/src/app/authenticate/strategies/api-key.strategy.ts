import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ApiKeyStatus, UserStatus } from '@libs/common-enum';

import { ApiKey } from '../../../database/entities/api-key.entity';
import { User } from '../../../database/entities/user.entity';
import { ApiKeyExpiredException } from '../../../exceptions/api-key-expired.exception';
import { ApiKeyNotFoundException } from '../../../exceptions/api-key-not-found.exception';
import { ApiKeyRevokedException } from '../../../exceptions/api-key-revoked.exception';
import { hashApiKey, isApiKeyFormat } from '../../api-key/api-key.util';
import { AuthenticatedPrincipal } from './jwt-default.strategy';

@Injectable()
export class ApiKeyStrategy {
  constructor(
    @InjectRepository(ApiKey)
    private readonly apiKeyRepository: Repository<ApiKey>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async validateCredentials(rawKey: string): Promise<AuthenticatedPrincipal & { apiKeyId: string }> {
    if (!isApiKeyFormat(rawKey)) {
      throw new ApiKeyNotFoundException();
    }

    const keyHash = hashApiKey(rawKey);
    const apiKey = await this.apiKeyRepository.findOne({ where: { keyHash } });
    if (!apiKey) {
      throw new ApiKeyNotFoundException();
    }

    if (apiKey.status === ApiKeyStatus.REVOKED) {
      throw new ApiKeyRevokedException();
    }

    if (apiKey.expiresAt && apiKey.expiresAt.getTime() <= Date.now()) {
      throw new ApiKeyExpiredException();
    }

    const user = await this.userRepository.findOne({
      where: { id: apiKey.botUserId, status: UserStatus.OK },
    });
    if (!user) {
      throw new ApiKeyNotFoundException();
    }

    apiKey.lastUsedAt = new Date();
    await this.apiKeyRepository.save(apiKey);

    return {
      userId: user.id,
      customerId: user.customerId,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      apiKeyId: apiKey.id,
    };
  }
}
