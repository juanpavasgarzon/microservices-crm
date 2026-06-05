import type { ObjectLiteral, SelectQueryBuilder } from 'typeorm';

export type FilterOperator = 'eq' | 'neq' | 'gte' | 'lte' | 'gt' | 'lt' | 'ilike' | 'in';

export interface ParsedFilterCondition {
  field: string;
  operator: FilterOperator;
  value: unknown;
}

export interface FilterApplyContext {
  alias: string;
}

export interface CursorFilterFieldDefinition<TFilter extends object> {
  field: keyof TFilter & string;
  operators: FilterOperator[];
  column?: string;
  defaultOperator?: FilterOperator;
  apply?: (
    qb: SelectQueryBuilder<ObjectLiteral>,
    condition: ParsedFilterCondition,
    ctx: FilterApplyContext,
  ) => void;
}
