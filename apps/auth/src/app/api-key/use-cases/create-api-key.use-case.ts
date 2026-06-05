import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { CustomerContext, UserContext, generateUuid, hashPassword, IUseCase } from '@libs/common-core';
import { CreateApiKeyDto } from '@libs/common-dto';
import { UserRole, UserStatus } from '@libs/common-enum';
import { CreateApiKeyResponse } from '@libs/common-response';

import { ApiKey } from '../../../database/entities/api-key.entity';
import { User } from '../../../database/entities/user.entity';
import { InvalidRoleAssignmentException } from '../../../exceptions/invalid-role-assignment.exception';
import { UserAlreadyExistsException } from '../../../exceptions/user-already-exists.exception';
import { mapApiKeyToCreateResponse } from '../api-key.mapper';
import { extractApiKeyPrefix, generateApiKeySecret, hashApiKey } from '../api-key.util';

@Injectable()
export class CreateApiKeyUseCase implements IUseCase<CreateApiKeyDto, CreateApiKeyResponse> {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async execute(dto: CreateApiKeyDto): Promise<CreateApiKeyResponse> {
    const admin = UserContext.get();
    const customer = CustomerContext.get();
    if (!admin || !customer) {
      throw new InvalidRoleAssignmentException();
    }

    if (dto.botEmail) {
      const existingUser = await this.dataSource.getRepository(User).findOne({ where: { email: dto.botEmail } });
      if (existingUser) {
        throw new UserAlreadyExistsException();
      }
    }

    const apiKeyId = generateUuid();
    const resolvedBotEmail = dto.botEmail ?? `api-key+${apiKeyId}@service.internal`;
    const secret = generateApiKeySecret();
    const keyPrefix = extractApiKeyPrefix(secret);
    const keyHash = hashApiKey(secret);
    const botPasswordHash = await hashPassword(generateUuid());

    const result = await this.dataSource.transaction(async (manager) => {
      const botUser = manager.create(User, {
        id: generateUuid(),
        customerId: customer.id,
        email: resolvedBotEmail,
        passwordHash: botPasswordHash,
        firstName: dto.botName ?? dto.name,
        lastName: 'Bot',
        role: UserRole.BOT,
        status: UserStatus.OK,
        notificationsEnabled: false,
      });
      const savedBotUser = await manager.save(botUser);

      const apiKey = manager.create(ApiKey, {
        id: apiKeyId,
        customerId: customer.id,
        botUserId: savedBotUser.id,
        name: dto.name,
        keyPrefix,
        keyHash,
        createdByUserId: admin.id,
        expiresAt: null,
        lastUsedAt: null,
      });
      const savedApiKey = await manager.save(apiKey);

      return { apiKey: savedApiKey, botUser: savedBotUser };
    });

    return mapApiKeyToCreateResponse(result.apiKey, result.botUser, secret);
  }
}
