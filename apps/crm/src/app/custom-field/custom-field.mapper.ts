import { CustomFieldResponse } from '@libs/common-response';

import { CustomFieldEntity } from '../../database/entities/custom-field.entity';

export function mapCustomFieldToResponse(entity: CustomFieldEntity): CustomFieldResponse {
  return {
    id: entity.id,
    key: entity.key,
    label: entity.label,
    description: entity.description ?? undefined,
    type: entity.type,
    entityType: entity.entityType,
    required: entity.required,
    options: entity.options ?? undefined,
    displayOrder: entity.displayOrder,
    active: entity.active,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
