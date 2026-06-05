import { Injectable } from '@nestjs/common';

import { CorrelationContext, IUseCase, generateUuid } from '@libs/common-core';
import { CreateSuppressionListDto } from '@libs/common-dto';
import { SuppressionListResponse } from '@libs/common-response';
import { SuppressionListVisibility } from '@libs/common-enum';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import { resolvePrivateListOwnerId } from '../suppression-list.access';
import { mapSuppressionListToResponse } from '../suppression-list.mapper';

@Injectable()
export class CreateSuppressionListUseCase implements IUseCase<CreateSuppressionListDto, SuppressionListResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: CreateSuppressionListDto): Promise<SuppressionListResponse> {
    const repo = await this.tenantConnection.getRepository(SuppressionListEntity);

    const list = new SuppressionListEntity();
    list.id = generateUuid();
    list.transactionId = CorrelationContext.getCorrelationId() ?? generateUuid();
    list.name = dto.name;
    list.description = dto.description ?? null;
    list.visibility = dto.visibility;

    if (dto.visibility === SuppressionListVisibility.PRIVATE) {
      list.ownerId = resolvePrivateListOwnerId();
    } else {
      list.ownerId = null;
    }

    const saved = await repo.save(list);
    return mapSuppressionListToResponse(saved, 0);
  }
}
