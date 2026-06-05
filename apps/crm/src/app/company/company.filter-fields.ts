import type { CursorFilterFieldDefinition } from '@libs/common-core';
import type { CompanyFilterDto } from '@libs/common-dto';

export const COMPANY_FILTER_FIELDS: CursorFilterFieldDefinition<CompanyFilterDto>[] = [
  { field: 'type', operators: ['eq'], column: 'c.type' },
  { field: 'industry', operators: ['eq'], column: 'c.industry' },
  { field: 'name', operators: ['ilike'], defaultOperator: 'ilike', column: 'c.name' },
];
