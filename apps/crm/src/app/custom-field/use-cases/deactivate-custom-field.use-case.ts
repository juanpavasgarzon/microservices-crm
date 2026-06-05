import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { DeactivateCustomFieldDto } from '@libs/common-dto';

import { TenantConnection } from '../../../database/tenant-connection';
import { CustomFieldEntity } from '../../../database/entities/custom-field.entity';
import { CustomFieldNotFoundException } from '../../../exceptions/custom-field-not-found.exception';

@Injectable()
export class DeactivateCustomFieldUseCase implements IUseCase<DeactivateCustomFieldDto, void> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: DeactivateCustomFieldDto): Promise<void> {
    const repo = await this.tenantConnection.getRepository(CustomFieldEntity);

    const existing = await repo.findOne({ where: { id: dto.id } });
    if (!existing) {
      throw new CustomFieldNotFoundException();
    }

    await repo.update({ id: dto.id }, { active: false });
  }
}
