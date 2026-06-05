import type { CursorFilterFieldDefinition } from '@libs/common-core';
import type { CustomFieldFilterDto } from '@libs/common-dto';

export const CUSTOM_FIELD_FILTER_FIELDS: CursorFilterFieldDefinition<CustomFieldFilterDto>[] = [
  { field: 'entityType', operators: ['eq'], column: 'f.entity_type' },
  { field: 'active', operators: ['eq'], column: 'f.active' },
  { field: 'key', operators: ['ilike'], defaultOperator: 'ilike', column: 'f.key' },
  { field: 'label', operators: ['ilike'], defaultOperator: 'ilike', column: 'f.label' },
];
