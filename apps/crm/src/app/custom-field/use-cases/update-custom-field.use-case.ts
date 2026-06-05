import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { UpdateCustomFieldDto } from '@libs/common-dto';
import { CustomFieldResponse } from '@libs/common-response';
import { CustomFieldType } from '@libs/common-enum';

import { TenantConnection } from '../../../database/tenant-connection';
import { CustomFieldEntity } from '../../../database/entities/custom-field.entity';
import { CustomFieldNotFoundException } from '../../../exceptions/custom-field-not-found.exception';
import { CustomFieldValidationException } from '../../../exceptions/custom-field-validation.exception';
import { mapCustomFieldToResponse } from '../custom-field.mapper';

@Injectable()
export class UpdateCustomFieldUseCase implements IUseCase<UpdateCustomFieldDto, CustomFieldResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: UpdateCustomFieldDto): Promise<CustomFieldResponse> {
    const repo = await this.tenantConnection.getRepository(CustomFieldEntity);
    const { id, ...fields } = dto;

    const existing = await repo.findOne({ where: { id } });
    if (!existing) {
      throw new CustomFieldNotFoundException();
    }

    if (fields.options !== undefined) {
      this.assertOptionsForType(existing.type, fields.options);
    }

    await repo.update({ id }, fields);

    const updated = await repo.findOne({ where: { id } });
    if (!updated) {
      throw new CustomFieldNotFoundException();
    }

    return mapCustomFieldToResponse(updated);
  }

  private assertOptionsForType(type: CustomFieldType, options: string[]): void {
    const isSelectType = type === CustomFieldType.SELECT || type === CustomFieldType.MULTI_SELECT;

    if (isSelectType && options.length === 0) {
      throw new CustomFieldValidationException('Select types require at least one option');
    }

    if (!isSelectType) {
      throw new CustomFieldValidationException('Options are only allowed for select types');
    }
  }
}
