import { Injectable } from '@nestjs/common';

import { ContactSuppressionListInputDto, CreateSuppressionListDto } from '@libs/common-dto';

import { TenantConnection } from '../../database/tenant-connection';
import { SuppressionListEntity } from '../../database/entities/suppression-list.entity';
import { SuppressionListNotFoundException } from '../../exceptions/suppression-list-not-found.exception';
import { assertCanWriteSuppressionList } from './suppression-list.access';
import { AddContactsToSuppressionListUseCase } from './use-cases/add-contacts-to-suppression-list.use-case';
import { CreateSuppressionListUseCase } from './use-cases/create-suppression-list.use-case';

@Injectable()
export class SuppressionListService {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly createSuppressionListUseCase: CreateSuppressionListUseCase,
    private readonly addContactsToSuppressionListUseCase: AddContactsToSuppressionListUseCase,
  ) {}

  async resolveOrCreate(input: ContactSuppressionListInputDto): Promise<string> {
    if (input.id) {
      const repo = await this.tenantConnection.getRepository(SuppressionListEntity);
      const list = await repo.findOne({ where: { id: input.id } });
      if (!list) {
        throw new SuppressionListNotFoundException();
      }

      assertCanWriteSuppressionList(list);
      return list.id;
    }

    const createDto: CreateSuppressionListDto = {
      name: input.name!,
      description: input.description,
      visibility: input.visibility!,
    };

    const created = await this.createSuppressionListUseCase.execute(createDto);
    return created.id;
  }

  async addContact(listId: string, contactId: string): Promise<void> {
    await this.addContactsToSuppressionListUseCase.execute({ listId, contactIds: [contactId] });
  }
}
