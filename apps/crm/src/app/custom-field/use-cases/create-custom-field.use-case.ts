import { Injectable } from '@nestjs/common';

import { IUseCase, generateUuid } from '@libs/common-core';
import { CreateCustomFieldDto } from '@libs/common-dto';
import { CustomFieldResponse } from '@libs/common-response';
import { CustomFieldType } from '@libs/common-enum';

import { TenantConnection } from '../../../database/tenant-connection';
import { CustomFieldEntity } from '../../../database/entities/custom-field.entity';
import { CustomFieldKeyDuplicateException } from '../../../exceptions/custom-field-key-duplicate.exception';
import { CustomFieldValidationException } from '../../../exceptions/custom-field-validation.exception';
import { mapCustomFieldToResponse } from '../custom-field.mapper';

@Injectable()
export class CreateCustomFieldUseCase implements IUseCase<CreateCustomFieldDto, CustomFieldResponse> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: CreateCustomFieldDto): Promise<CustomFieldResponse> {
    this.assertOptionsForType(dto.type, dto.options);

    const repo = await this.tenantConnection.getRepository(CustomFieldEntity);

    const duplicate = await repo.findOne({ where: { key: dto.key, entityType: dto.entityType } });
    if (duplicate) {
      throw new CustomFieldKeyDuplicateException();
    }

    const field = new CustomFieldEntity();
    field.id = generateUuid();
    field.key = dto.key;
    field.label = dto.label;
    field.description = dto.description ?? null;
    field.type = dto.type;
    field.entityType = dto.entityType;
    field.required = dto.required ?? false;
    field.options = dto.options ?? null;
    field.displayOrder = dto.displayOrder ?? 0;
    field.active = true;

    const saved = await repo.save(field);
    return mapCustomFieldToResponse(saved);
  }

  private assertOptionsForType(type: CustomFieldType, options?: string[]): void {
    const isSelectType = type === CustomFieldType.SELECT || type === CustomFieldType.MULTI_SELECT;

    if (isSelectType && (!options || options.length === 0)) {
      throw new CustomFieldValidationException('Select types require at least one option');
    }

    if (!isSelectType && options !== undefined) {
      throw new CustomFieldValidationException('Options are only allowed for select types');
    }
  }
}
