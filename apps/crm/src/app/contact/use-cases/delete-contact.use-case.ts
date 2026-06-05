import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { DeleteContactDto } from '@libs/common-dto';

import { TenantConnection } from '../../../database/tenant-connection';
import { ContactEntity } from '../../../database/entities/contact.entity';
import { ContactNotFoundException } from '../../../exceptions/contact-not-found.exception';

@Injectable()
export class DeleteContactUseCase implements IUseCase<DeleteContactDto, void> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: DeleteContactDto): Promise<void> {
    const repo = await this.tenantConnection.getRepository(ContactEntity);

    const existing = await repo.findOne({ where: { id: dto.id } });
    if (!existing) {
      throw new ContactNotFoundException();
    }

    await repo.delete({ id: dto.id });
  }
}
