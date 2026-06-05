import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { FindCustomFieldByIdDto } from '@libs/common-dto';
import { CustomFieldResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { CustomFieldEntity } from '../../../database/entities/custom-field.entity';
import { CustomFieldNotFoundException } from '../../../exceptions/custom-field-not-found.exception';
import { mapCustomFieldToResponse } from '../custom-field.mapper';

@Injectable()
export class FindCustomFieldByIdUseCase implements IUseCase<FindCustomFieldByIdDto, CustomFieldResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: FindCustomFieldByIdDto): Promise<CustomFieldResponse> {
    const repo = await this.tenantConnection.getRepository(CustomFieldEntity);

    const field = await repo.findOne({ where: { id: dto.id } });
    if (!field) {
      throw new CustomFieldNotFoundException();
    }

    return mapCustomFieldToResponse(field);
  }
}
