import { Injectable } from '@nestjs/common';
import { In } from 'typeorm';

import { IUseCase, UserContext, generateUuid } from '@libs/common-core';
import { AddContactsToSuppressionListDto } from '@libs/common-dto';

import { TenantConnection } from '../../../database/tenant-connection';
import { SuppressionListContactEntity } from '../../../database/entities/suppression-list-contact.entity';
import { SuppressionListEntity } from '../../../database/entities/suppression-list.entity';
import { ContactAlreadyInSuppressionListException } from '../../../exceptions/contact-already-in-suppression-list.exception';
import { SuppressionListNotFoundException } from '../../../exceptions/suppression-list-not-found.exception';
import { UnauthorizedException } from '../../../exceptions/unauthorized.exception';
import { ContactService } from '../../contact/contact.service';
import { assertCanWriteSuppressionList } from '../suppression-list.access';

@Injectable()
export class AddContactsToSuppressionListUseCase implements IUseCase<AddContactsToSuppressionListDto, void> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly contactService: ContactService,
  ) {}

  async execute(dto: AddContactsToSuppressionListDto): Promise<void> {
    const listRepo = await this.tenantConnection.getRepository(SuppressionListEntity);
    const memberRepo = await this.tenantConnection.getRepository(SuppressionListContactEntity);

    const list = await listRepo.findOne({ where: { id: dto.listId } });
    if (!list) {
      throw new SuppressionListNotFoundException();
    }

    assertCanWriteSuppressionList(list);

    const uniqueContactIds = [...new Set(dto.contactIds)];
    await this.contactService.assertExist(uniqueContactIds);

    const existingMembers = await memberRepo.find({
      where: { listId: dto.listId, contactId: In(uniqueContactIds) },
    });
    if (existingMembers.length > 0) {
      throw new ContactAlreadyInSuppressionListException();
    }

    const addedBy = UserContext.getUserId();
    if (!addedBy) {
      throw new UnauthorizedException();
    }

    const members = uniqueContactIds.map((contactId) => {
      const member = new SuppressionListContactEntity();
      member.id = generateUuid();
      member.listId = dto.listId;
      member.contactId = contactId;
      member.addedBy = addedBy;
      return member;
    });

    await memberRepo.save(members);
  }
}
