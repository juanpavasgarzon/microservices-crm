import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { ListApiKeysResponse } from '@libs/common-response';

import { ApiKey } from '../../../database/entities/api-key.entity';
import { mapApiKeyToResponse } from '../api-key.mapper';

@Injectable()
export class ListApiKeysUseCase implements IUseCase<void, ListApiKeysResponse> {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async execute(): Promise<ListApiKeysResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      return { items: [] };
    }

    const apiKeys = await this.dataSource.getRepository(ApiKey).find({
      where: { customerId: customer.id },
      relations: { botUser: true },
      order: { createdAt: 'DESC' },
    });

    const items = apiKeys.map((apiKey) => mapApiKeyToResponse(apiKey, apiKey.botUser));

    return { items };
  }
}
