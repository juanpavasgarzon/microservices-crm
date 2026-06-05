import type { SelectQueryBuilder } from 'typeorm';

import type { CursorFilterFieldDefinition } from '@libs/common-core';
import type { SuppressionListFilterDto } from '@libs/common-dto';
import { SuppressionListVisibility } from '@libs/common-enum';

import { SuppressionListEntity } from '../../database/entities/suppression-list.entity';

export const SUPPRESSION_LIST_FILTER_FIELDS: CursorFilterFieldDefinition<SuppressionListFilterDto>[] = [
  { field: 'visibility', operators: ['eq'], column: 's.visibility' },
  { field: 'name', operators: ['ilike'], defaultOperator: 'ilike', column: 's.name' },
];

export function applySuppressionListVisibilityAcl(
  qb: SelectQueryBuilder<SuppressionListEntity>,
  userId: string | undefined,
): SelectQueryBuilder<SuppressionListEntity> {
  if (userId) {
    qb.where('(s.visibility = :public OR (s.visibility = :private AND s.owner_id = :userId))', {
      public: SuppressionListVisibility.PUBLIC,
      private: SuppressionListVisibility.PRIVATE,
      userId,
    });
  } else {
    qb.where('s.visibility = :public', { public: SuppressionListVisibility.PUBLIC });
  }

  return qb;
}
