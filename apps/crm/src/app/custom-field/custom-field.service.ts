import { Injectable } from '@nestjs/common';
import { In } from 'typeorm';

import { CustomFieldValueInputDto } from '@libs/common-dto';
import { CustomFieldValueResponse } from '@libs/common-response';
import { CustomFieldEntityType } from '@libs/common-enum';

import { TenantConnection } from '../../database/tenant-connection';
import { CustomFieldEntity } from '../../database/entities/custom-field.entity';
import { ValidateCustomFieldsUseCase } from './use-cases/validate-custom-fields.use-case';

@Injectable()
export class CustomFieldService {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly validateCustomFieldsUseCase: ValidateCustomFieldsUseCase,
  ) {}

  async validateForContact(
    values?: CustomFieldValueInputDto[],
    existingValues?: Record<string, unknown>,
  ): Promise<Record<string, unknown>> {
    return this.validateCustomFieldsUseCase.execute({
      entityType: CustomFieldEntityType.CONTACT,
      values: this.toValueRecord(values),
      existingValues,
    });
  }

  async validateForCompany(
    values?: CustomFieldValueInputDto[],
    existingValues?: Record<string, unknown>,
  ): Promise<Record<string, unknown>> {
    return this.validateCustomFieldsUseCase.execute({
      entityType: CustomFieldEntityType.COMPANY,
      values: this.toValueRecord(values),
      existingValues,
    });
  }

  async mapValuesToResponse(
    stored: Record<string, unknown>,
    entityType: CustomFieldEntityType,
  ): Promise<CustomFieldValueResponse[]> {
    const [mapped] = await this.mapValuesBatchToResponse([stored], entityType);
    return mapped;
  }

  async mapValuesBatchToResponse(
    storedValues: Record<string, unknown>[],
    entityType: CustomFieldEntityType,
  ): Promise<CustomFieldValueResponse[][]> {
    const fieldIds = new Set<string>();

    for (const stored of storedValues) {
      for (const fieldId of Object.keys(stored)) {
        fieldIds.add(fieldId);
      }
    }

    if (fieldIds.size === 0) {
      return storedValues.map(() => []);
    }

    const repo = await this.tenantConnection.getRepository(CustomFieldEntity);
    const definitions = await repo.find({
      where: { id: In([...fieldIds]), entityType },
    });
    const definitionById = new Map(definitions.map((definition) => [definition.id, definition]));

    return storedValues.map((stored) => this.buildValueResponses(stored, definitionById));
  }

  private toValueRecord(values?: CustomFieldValueInputDto[]): Record<string, unknown> | undefined {
    if (values === undefined) {
      return undefined;
    }

    const record: Record<string, unknown> = {};
    for (const item of values) {
      record[item.id] = item.value;
    }

    return record;
  }

  private buildValueResponses(
    stored: Record<string, unknown>,
    definitionById: Map<string, CustomFieldEntity>,
  ): CustomFieldValueResponse[] {
    const responses: CustomFieldValueResponse[] = [];

    for (const [fieldId, value] of Object.entries(stored)) {
      const definition = definitionById.get(fieldId);
      if (!definition) {
        continue;
      }

      responses.push({
        id: definition.id,
        key: definition.key,
        label: definition.label,
        description: definition.description ?? undefined,
        value,
      });
    }

    return responses.sort((left, right) => {
      const leftOrder = definitionById.get(left.id)?.displayOrder ?? 0;
      const rightOrder = definitionById.get(right.id)?.displayOrder ?? 0;
      return leftOrder - rightOrder;
    });
  }
}
