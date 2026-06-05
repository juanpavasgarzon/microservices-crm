import { Injectable } from '@nestjs/common';

import { IUseCase, paginateCursorQuery } from '@libs/common-core';
import { ListContactsDto } from '@libs/common-dto';
import { ListContactsResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { ContactEntity } from '../../../database/entities/contact.entity';
import { CONTACT_FILTER_FIELDS } from '../contact.filter-fields';
import { ContactService } from '../contact.service';

@Injectable()
export class ListContactsUseCase implements IUseCase<ListContactsDto, ListContactsResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly contactService: ContactService,
  ) {}

  async execute(dto: ListContactsDto): Promise<ListContactsResponse> {
    const repo = await this.tenantConnection.getRepository(ContactEntity);

    const page = await paginateCursorQuery({
      createQueryBuilder: () => repo.createQueryBuilder('c'),
      filter: dto.filter,
      filterFields: CONTACT_FILTER_FIELDS,
      cursor: dto.cursor,
      limit: dto.limit,
      alias: 'c',
    });

    return {
      items: await this.contactService.toResponseBatch(page.items),
      metadata: page.metadata,
    };
  }
}
