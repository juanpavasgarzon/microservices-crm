import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { FindSuppressionListByIdDto } from '@libs/common-dto';
import { SuppressionListResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListContactEntity } from '../../../database/entities/suppression-list-contact.entity';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import { SuppressionListNotFoundException } from '../../../exceptions/suppression-list-not-found.exception';
import { assertCanReadSuppressionList } from '../suppression-list.access';
import { mapSuppressionListToResponse } from '../suppression-list.mapper';

@Injectable()
export class FindSuppressionListByIdUseCase implements IUseCase<FindSuppressionListByIdDto, SuppressionListResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: FindSuppressionListByIdDto): Promise<SuppressionListResponse> {
    const repo = await this.tenantConnection.getRepository(SuppressionListEntity);
    const memberRepo = await this.tenantConnection.getRepository(SuppressionListContactEntity);

    const list = await repo.findOne({ where: { id: dto.id } });
    if (!list) {
      throw new SuppressionListNotFoundException();
    }

    assertCanReadSuppressionList(list);

    const contactCount = await memberRepo.count({ where: { listId: dto.id } });
    return mapSuppressionListToResponse(list, contactCount);
  }
}
