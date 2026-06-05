import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { CreateContactDto, DeleteContactDto, FindContactByIdDto, ListContactsDto, UpdateContactDto } from '@libs/common-dto';
import { ContactResponse, ListContactsResponse } from '@libs/common-response';

import { CreateContactUseCase } from '../use-cases/create-contact.use-case';
import { UpdateContactUseCase } from '../use-cases/update-contact.use-case';
import { DeleteContactUseCase } from '../use-cases/delete-contact.use-case';
import { ListContactsUseCase } from '../use-cases/list-contacts.use-case';
import { FindContactByIdUseCase } from '../use-cases/find-contact-by-id.use-case';

@Controller()
export class ContactController {
  constructor(
    private readonly createContactUseCase: CreateContactUseCase,
    private readonly updateContactUseCase: UpdateContactUseCase,
    private readonly deleteContactUseCase: DeleteContactUseCase,
    private readonly listContactsUseCase: ListContactsUseCase,
    private readonly findContactByIdUseCase: FindContactByIdUseCase,
  ) {}

  @MessagePattern({ cmd: 'crm.contact.create' })
  create(@Payload() dto: CreateContactDto): Promise<ContactResponse> {
    return this.createContactUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.contact.update' })
  update(@Payload() dto: UpdateContactDto): Promise<ContactResponse> {
    return this.updateContactUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.contact.delete' })
  delete(@Payload() dto: DeleteContactDto): Promise<void> {
    return this.deleteContactUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.contact.list' })
  list(@Payload() dto: ListContactsDto): Promise<ListContactsResponse> {
    return this.listContactsUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.contact.find-by-id' })
  findById(@Payload() dto: FindContactByIdDto): Promise<ContactResponse> {
    return this.findContactByIdUseCase.execute(dto);
  }
}
