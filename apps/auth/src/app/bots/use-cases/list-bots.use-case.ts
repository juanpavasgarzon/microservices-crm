import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { UserRole } from '@libs/common-enum';
import { BotResponse, ListBotsResponse } from '@libs/common-response';

import { ApiKey } from '../../../database/entities/api-key.entity';
import { User } from '../../../database/entities/user.entity';

@Injectable()
export class ListBotsUseCase implements IUseCase<void, ListBotsResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(ApiKey)
    private readonly apiKeyRepository: Repository<ApiKey>,
  ) {}

  async execute(): Promise<ListBotsResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      return { items: [] };
    }

    const bots = await this.userRepository.find({
      where: {
        customerId: customer.id,
        role: UserRole.BOT,
      },
      order: { createdAt: 'DESC' },
    });

    const apiKeys = await this.apiKeyRepository.find({
      where: { customerId: customer.id },
    });

    const apiKeyByBotUserId = new Map(apiKeys.map((apiKey) => [apiKey.botUserId, apiKey]));

    const items: BotResponse[] = bots.flatMap((bot) => {
      const apiKey = apiKeyByBotUserId.get(bot.id);
      if (!apiKey) {
        return [];
      }

      return [
        {
          id: bot.id,
          name: bot.firstName,
          email: bot.email,
          status: bot.status,
          apiKeyId: apiKey.id,
          apiKeyName: apiKey.name,
          keyPrefix: apiKey.keyPrefix,
          apiKeyStatus: apiKey.status,
          lastUsedAt: apiKey.lastUsedAt ?? undefined,
          createdAt: bot.createdAt,
        },
      ];
    });

    return { items };
  }
}
