import { Injectable } from '@nestjs/common';

import { IUseCase, paginateCursorQuery } from '@libs/common-core';
import { ListSuppressionListContactsDto } from '@libs/common-dto';
import { ListSuppressionListContactsResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListContactEntity } from '../../../database/entities/suppression-list-contact.entity';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import { SuppressionListNotFoundException } from '../../../exceptions/suppression-list-not-found.exception';
import { ContactService } from '../../contact/contact.service';
import { assertCanReadSuppressionList } from '../suppression-list.access';

@Injectable()
export class ListSuppressionListContactsUseCase implements IUseCase<
  ListSuppressionListContactsDto,
  ListSuppressionListContactsResponse
> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly contactService: ContactService,
  ) {}

  async execute(dto: ListSuppressionListContactsDto): Promise<ListSuppressionListContactsResponse> {
    const listRepo = await this.tenantConnection.getRepository(SuppressionListEntity);
    const memberRepo = await this.tenantConnection.getRepository(SuppressionListContactEntity);

    const list = await listRepo.findOne({ where: { id: dto.listId } });
    if (!list) {
      throw new SuppressionListNotFoundException();
    }

    assertCanReadSuppressionList(list);

    const page = await paginateCursorQuery({
      createQueryBuilder: () => memberRepo.createQueryBuilder('m'),
      prepareQueryBuilder: (qb) =>
        qb.where('m.list_id = :listId', { listId: dto.listId }).innerJoinAndSelect('m.contact', 'c'),
      filterFields: [],
      cursor: dto.cursor,
      limit: dto.limit,
      alias: 'm',
    });

    return {
      items: await this.contactService.toResponseBatch(page.items.map((member) => member.contact)),
      metadata: page.metadata,
    };
  }
}
