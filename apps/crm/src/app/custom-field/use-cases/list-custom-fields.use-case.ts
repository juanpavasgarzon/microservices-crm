import { Injectable } from '@nestjs/common';

import { IUseCase, paginateCursorQuery } from '@libs/common-core';
import { ListCustomFieldsDto } from '@libs/common-dto';
import { ListCustomFieldsResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { CustomFieldEntity } from '../../../database/entities/custom-field.entity';
import { CUSTOM_FIELD_FILTER_FIELDS } from '../custom-field.filter-fields';
import { mapCustomFieldToResponse } from '../custom-field.mapper';

@Injectable()
export class ListCustomFieldsUseCase implements IUseCase<ListCustomFieldsDto, ListCustomFieldsResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: ListCustomFieldsDto): Promise<ListCustomFieldsResponse> {
    const repo = await this.tenantConnection.getRepository(CustomFieldEntity);

    const page = await paginateCursorQuery({
      createQueryBuilder: () => repo.createQueryBuilder('f'),
      filter: dto.filter,
      filterFields: CUSTOM_FIELD_FILTER_FIELDS,
      cursor: dto.cursor,
      limit: dto.limit,
      alias: 'f',
    });

    return {
      items: page.items.map(mapCustomFieldToResponse),
      metadata: page.metadata,
    };
  }
}
