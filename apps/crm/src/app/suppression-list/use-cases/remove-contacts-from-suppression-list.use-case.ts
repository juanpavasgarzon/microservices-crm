import { Injectable } from '@nestjs/common';
import { In } from 'typeorm';

import { IUseCase } from '@libs/common-core';
import { RemoveContactsFromSuppressionListDto } from '@libs/common-dto';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListContactEntity } from '../../../database/entities/suppression-list-contact.entity';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import { ContactNotInSuppressionListException } from '../../../exceptions/contact-not-in-suppression-list.exception';
import { SuppressionListNotFoundException } from '../../../exceptions/suppression-list-not-found.exception';
import { assertCanWriteSuppressionList } from '../suppression-list.access';

@Injectable()
export class RemoveContactsFromSuppressionListUseCase implements IUseCase<RemoveContactsFromSuppressionListDto, void> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: RemoveContactsFromSuppressionListDto): Promise<void> {
    const listRepo = await this.tenantConnection.getRepository(SuppressionListEntity);
    const memberRepo = await this.tenantConnection.getRepository(SuppressionListContactEntity);

    const list = await listRepo.findOne({ where: { id: dto.listId } });
    if (!list) {
      throw new SuppressionListNotFoundException();
    }

    assertCanWriteSuppressionList(list);

    const uniqueContactIds = [...new Set(dto.contactIds)];
    const existingMembers = await memberRepo.find({
      where: { listId: dto.listId, contactId: In(uniqueContactIds) },
    });

    if (existingMembers.length !== uniqueContactIds.length) {
      throw new ContactNotInSuppressionListException();
    }

    await memberRepo.delete({ listId: dto.listId, contactId: In(uniqueContactIds) });
  }
}
