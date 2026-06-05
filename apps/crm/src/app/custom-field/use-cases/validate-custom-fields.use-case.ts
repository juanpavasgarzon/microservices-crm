import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { ValidateCustomFieldsDto } from '@libs/common-dto';
import { CustomFieldEntityType, CustomFieldType } from '@libs/common-enum';

import { TenantConnection } from '../../../database/tenant-connection';
import { CustomFieldEntity } from '../../../database/entities/custom-field.entity';
import { CustomFieldValidationException } from '../../../exceptions/custom-field-validation.exception';

@Injectable()
export class ValidateCustomFieldsUseCase implements IUseCase<ValidateCustomFieldsDto, Record<string, unknown>> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: ValidateCustomFieldsDto): Promise<Record<string, unknown>> {
    const repo = await this.tenantConnection.getRepository(CustomFieldEntity);

    const definitions = await repo.find({
      where: { entityType: dto.entityType, active: true },
      order: { displayOrder: 'ASC' },
    });

    const existingValues = dto.existingValues ?? {};
    const incomingValues = dto.values ?? {};
    const merged: Record<string, unknown> = { ...existingValues };

    for (const [fieldId, value] of Object.entries(incomingValues)) {
      if (value === null) {
        delete merged[fieldId];
      } else {
        merged[fieldId] = value;
      }
    }

    const definitionById = new Map(definitions.map((definition) => [definition.id, definition]));

    for (const fieldId of Object.keys(merged)) {
      const definition = definitionById.get(fieldId);
      if (!definition) {
        throw new CustomFieldValidationException(`Unknown or inactive custom field: ${fieldId}`);
      }

      this.validateValue(definition, merged[fieldId]);
    }

    for (const definition of definitions) {
      if (definition.required && merged[definition.id] === undefined) {
        throw new CustomFieldValidationException(`Required custom field missing: ${definition.key}`);
      }
    }

    return merged;
  }

  private validateValue(definition: CustomFieldEntity, value: unknown): void {
    switch (definition.type) {
      case CustomFieldType.TEXT:
        if (typeof value !== 'string') {
          throw new CustomFieldValidationException(`Field ${definition.key} must be a string`);
        }
        break;

      case CustomFieldType.NUMBER:
        if (typeof value !== 'number' || Number.isNaN(value)) {
          throw new CustomFieldValidationException(`Field ${definition.key} must be a number`);
        }
        break;

      case CustomFieldType.BOOLEAN:
        if (typeof value !== 'boolean') {
          throw new CustomFieldValidationException(`Field ${definition.key} must be a boolean`);
        }
        break;

      case CustomFieldType.DATE:
        if (typeof value !== 'string' || Number.isNaN(Date.parse(value))) {
          throw new CustomFieldValidationException(`Field ${definition.key} must be a valid ISO date string`);
        }
        break;

      case CustomFieldType.SELECT:
        if (typeof value !== 'string' || !definition.options?.includes(value)) {
          throw new CustomFieldValidationException(`Field ${definition.key} must be one of the allowed options`);
        }
        break;

      case CustomFieldType.MULTI_SELECT:
        if (!Array.isArray(value) || !value.every((item) => typeof item === 'string' && definition.options?.includes(item))) {
          throw new CustomFieldValidationException(`Field ${definition.key} must be an array of allowed options`);
        }
        break;

      default:
        throw new CustomFieldValidationException(`Unsupported custom field type: ${definition.type}`);
    }
  }
}
