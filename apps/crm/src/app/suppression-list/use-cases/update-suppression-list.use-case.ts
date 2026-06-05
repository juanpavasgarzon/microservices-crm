import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { UpdateSuppressionListDto } from '@libs/common-dto';
import { SuppressionListResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListContactEntity } from '../../../database/entities/suppression-list-contact.entity';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import { SuppressionListNotFoundException } from '../../../exceptions/suppression-list-not-found.exception';
import { assertCanWriteSuppressionList } from '../suppression-list.access';
import { mapSuppressionListToResponse } from '../suppression-list.mapper';

@Injectable()
export class UpdateSuppressionListUseCase implements IUseCase<UpdateSuppressionListDto, SuppressionListResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: UpdateSuppressionListDto): Promise<SuppressionListResponse> {
    const repo = await this.tenantConnection.getRepository(SuppressionListEntity);
    const memberRepo = await this.tenantConnection.getRepository(SuppressionListContactEntity);
    const { id, ...fields } = dto;

    const existing = await repo.findOne({ where: { id } });
    if (!existing) {
      throw new SuppressionListNotFoundException();
    }

    assertCanWriteSuppressionList(existing);

    await repo.update({ id }, fields);

    const updated = await repo.findOne({ where: { id } });
    if (!updated) {
      throw new SuppressionListNotFoundException();
    }

    const contactCount = await memberRepo.count({ where: { listId: id } });
    return mapSuppressionListToResponse(updated, contactCount);
  }
}
