import type { ObjectLiteral, SelectQueryBuilder } from 'typeorm';

import type { CursorFilterFieldDefinition, ParsedFilterCondition } from '@libs/common-core';
import type { ContactFilterDto } from '@libs/common-dto';

function applyEmailFilter(
  qb: SelectQueryBuilder<ObjectLiteral>,
  condition: ParsedFilterCondition,
): void {
  const paramKey = 'filter_email_ilike';
  const values = Array.isArray(condition.value) ? condition.value : [condition.value];
  const patterns = values.map((item) => `%${String(item)}%`);
  qb.andWhere(`c.emails::text ILIKE ANY (:${paramKey})`, { [paramKey]: patterns });
}

export const CONTACT_FILTER_FIELDS: CursorFilterFieldDefinition<ContactFilterDto>[] = [
  { field: 'blacklisted', operators: ['eq'], column: 'c.blacklisted' },
  { field: 'assignedTo', operators: ['eq'], column: 'c.assigned_to' },
  { field: 'firstName', operators: ['ilike'], defaultOperator: 'ilike', column: 'c.first_name' },
  { field: 'lastName', operators: ['ilike'], defaultOperator: 'ilike', column: 'c.last_name' },
  {
    field: 'email',
    operators: ['ilike'],
    defaultOperator: 'ilike',
    apply: (qb, condition) => applyEmailFilter(qb, condition),
  },
];
