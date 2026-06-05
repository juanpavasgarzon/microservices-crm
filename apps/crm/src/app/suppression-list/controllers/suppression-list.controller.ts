import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import {
  AddContactsToSuppressionListDto,
  CreateSuppressionListDto,
  DeleteSuppressionListDto,
  FindSuppressionListByIdDto,
  ListSuppressionListContactsDto,
  ListSuppressionListsDto,
  RemoveContactsFromSuppressionListDto,
  UpdateSuppressionListDto,
} from '@libs/common-dto';
import { ListSuppressionListContactsResponse, ListSuppressionListsResponse, SuppressionListResponse } from '@libs/common-response';

import { AddContactsToSuppressionListUseCase } from '../use-cases/add-contacts-to-suppression-list.use-case';
import { CreateSuppressionListUseCase } from '../use-cases/create-suppression-list.use-case';
import { DeleteSuppressionListUseCase } from '../use-cases/delete-suppression-list.use-case';
import { FindSuppressionListByIdUseCase } from '../use-cases/find-suppression-list-by-id.use-case';
import { ListSuppressionListContactsUseCase } from '../use-cases/list-suppression-list-contacts.use-case';
import { ListSuppressionListsUseCase } from '../use-cases/list-suppression-lists.use-case';
import { RemoveContactsFromSuppressionListUseCase } from '../use-cases/remove-contacts-from-suppression-list.use-case';
import { UpdateSuppressionListUseCase } from '../use-cases/update-suppression-list.use-case';

@Controller()
export class SuppressionListController {
  constructor(
    private readonly createSuppressionListUseCase: CreateSuppressionListUseCase,
    private readonly updateSuppressionListUseCase: UpdateSuppressionListUseCase,
    private readonly deleteSuppressionListUseCase: DeleteSuppressionListUseCase,
    private readonly findSuppressionListByIdUseCase: FindSuppressionListByIdUseCase,
    private readonly listSuppressionListsUseCase: ListSuppressionListsUseCase,
    private readonly addContactsToSuppressionListUseCase: AddContactsToSuppressionListUseCase,
    private readonly removeContactsFromSuppressionListUseCase: RemoveContactsFromSuppressionListUseCase,
    private readonly listSuppressionListContactsUseCase: ListSuppressionListContactsUseCase,
  ) {}

  @MessagePattern({ cmd: 'crm.suppression-list.create' })
  create(@Payload() dto: CreateSuppressionListDto): Promise<SuppressionListResponse> {
    return this.createSuppressionListUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.suppression-list.update' })
  update(@Payload() dto: UpdateSuppressionListDto): Promise<SuppressionListResponse> {
    return this.updateSuppressionListUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.suppression-list.delete' })
  delete(@Payload() dto: DeleteSuppressionListDto): Promise<void> {
    return this.deleteSuppressionListUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.suppression-list.list' })
  list(@Payload() dto: ListSuppressionListsDto): Promise<ListSuppressionListsResponse> {
    return this.listSuppressionListsUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.suppression-list.find-by-id' })
  findById(@Payload() dto: FindSuppressionListByIdDto): Promise<SuppressionListResponse> {
    return this.findSuppressionListByIdUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.suppression-list.add-contacts' })
  addContacts(@Payload() dto: AddContactsToSuppressionListDto): Promise<void> {
    return this.addContactsToSuppressionListUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.suppression-list.remove-contacts' })
  removeContacts(@Payload() dto: RemoveContactsFromSuppressionListDto): Promise<void> {
    return this.removeContactsFromSuppressionListUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.suppression-list.list-contacts' })
  listContacts(@Payload() dto: ListSuppressionListContactsDto): Promise<ListSuppressionListContactsResponse> {
    return this.listSuppressionListContactsUseCase.execute(dto);
  }
}
