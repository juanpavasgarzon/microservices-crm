import { Injectable } from '@nestjs/common';

import { IUseCase, UserContext, paginateCursorQuery } from '@libs/common-core';
import { ListSuppressionListsDto } from '@libs/common-dto';
import { ListSuppressionListsResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListContactEntity } from '../../../database/entities/suppression-list-contact.entity';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import {
  SUPPRESSION_LIST_FILTER_FIELDS,
  applySuppressionListVisibilityAcl,
} from '../suppression-list.filter-fields';
import { mapSuppressionListToResponse } from '../suppression-list.mapper';

@Injectable()
export class ListSuppressionListsUseCase implements IUseCase<ListSuppressionListsDto, ListSuppressionListsResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: ListSuppressionListsDto): Promise<ListSuppressionListsResponse> {
    const repo = await this.tenantConnection.getRepository(SuppressionListEntity);
    const memberRepo = await this.tenantConnection.getRepository(SuppressionListContactEntity);
    const userId = UserContext.getUserId();

    const page = await paginateCursorQuery({
      createQueryBuilder: () => repo.createQueryBuilder('s'),
      prepareQueryBuilder: (qb) => applySuppressionListVisibilityAcl(qb, userId),
      filter: dto.filter,
      filterFields: SUPPRESSION_LIST_FILTER_FIELDS,
      cursor: dto.cursor,
      limit: dto.limit,
      alias: 's',
    });

    const items = await Promise.all(
      page.items.map(async (entity) => {
        const contactCount = await memberRepo.count({ where: { listId: entity.id } });
        return mapSuppressionListToResponse(entity, contactCount);
      }),
    );

    return {
      items,
      metadata: page.metadata,
    };
  }
}
