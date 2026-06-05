import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { FindContactByIdDto } from '@libs/common-dto';
import { ContactResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { ContactEntity } from '../../../database/entities/contact.entity';
import { ContactNotFoundException } from '../../../exceptions/contact-not-found.exception';
import { ContactService } from '../contact.service';

@Injectable()
export class FindContactByIdUseCase implements IUseCase<FindContactByIdDto, ContactResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly contactService: ContactService,
  ) {}

  async execute(dto: FindContactByIdDto): Promise<ContactResponse> {
    const repo = await this.tenantConnection.getRepository(ContactEntity);

    const contact = await repo.findOne({ where: { id: dto.id } });
    if (!contact) {
      throw new ContactNotFoundException();
    }

    return this.contactService.toResponse(contact);
  }
}
