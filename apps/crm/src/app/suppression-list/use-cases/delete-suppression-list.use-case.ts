import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { DeleteSuppressionListDto } from '@libs/common-dto';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import { SuppressionListNotFoundException } from '../../../exceptions/suppression-list-not-found.exception';
import { assertCanWriteSuppressionList } from '../suppression-list.access';

@Injectable()
export class DeleteSuppressionListUseCase implements IUseCase<DeleteSuppressionListDto, void> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: DeleteSuppressionListDto): Promise<void> {
    const repo = await this.tenantConnection.getRepository(SuppressionListEntity);

    const existing = await repo.findOne({ where: { id: dto.id } });
    if (!existing) {
      throw new SuppressionListNotFoundException();
    }

    assertCanWriteSuppressionList(existing);

    await repo.delete({ id: dto.id });
  }
}
