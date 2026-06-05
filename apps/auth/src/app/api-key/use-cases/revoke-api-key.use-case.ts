import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { RevokeApiKeyDto } from '@libs/common-dto';
import { ApiKeyStatus, UserStatus } from '@libs/common-enum';

import { ApiKey } from '../../../database/entities/api-key.entity';
import { User } from '../../../database/entities/user.entity';
import { ApiKeyNotFoundException } from '../../../exceptions/api-key-not-found.exception';

@Injectable()
export class RevokeApiKeyUseCase implements IUseCase<RevokeApiKeyDto, void> {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async execute(dto: RevokeApiKeyDto): Promise<void> {
    const customer = CustomerContext.get();
    if (!customer) {
      throw new ApiKeyNotFoundException();
    }

    const apiKey = await this.dataSource.getRepository(ApiKey).findOne({
      where: { id: dto.id, customerId: customer.id },
    });
    if (!apiKey) {
      throw new ApiKeyNotFoundException();
    }

    if (apiKey.status === ApiKeyStatus.REVOKED) {
      return;
    }

    await this.dataSource.transaction(async (manager) => {
      await manager.update(ApiKey, { id: apiKey.id }, { status: ApiKeyStatus.REVOKED });
      await manager.update(User, { id: apiKey.botUserId }, { status: UserStatus.SUSPENDED });
    });
  }
}
