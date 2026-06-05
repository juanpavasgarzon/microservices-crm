import type { ObjectLiteral, SelectQueryBuilder } from 'typeorm';

import {
  type CursorFilterFieldDefinition,
  type FilterApplyContext,
  type FilterOperator,
  type ParsedFilterCondition,
} from './filter-pipeline.types';

const OPERATOR_KEYS: FilterOperator[] = ['eq', 'neq', 'gte', 'lte', 'gt', 'lt', 'ilike', 'in'];

function isEmptyValue(value: unknown): boolean {
  if (value === undefined || value === null) {
    return true;
  }

  if (typeof value === 'string' && value === '') {
    return true;
  }

  if (Array.isArray(value) && value.length === 0) {
    return true;
  }

  return false;
}

function isOperatorObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((key) => OPERATOR_KEYS.includes(key as FilterOperator));
}

function resolveOperator<TFilter extends object>(
  fieldDef: CursorFilterFieldDefinition<TFilter>,
  rawValue: unknown,
): FilterOperator {
  if (fieldDef.defaultOperator) {
    return fieldDef.defaultOperator;
  }

  if (Array.isArray(rawValue)) {
    if (fieldDef.operators.includes('ilike')) {
      return 'ilike';
    }

    if (fieldDef.operators.includes('in')) {
      return 'in';
    }
  }

  return fieldDef.operators[0] ?? 'eq';
}

export function extractFilterConditions<TFilter extends object>(
  filter: TFilter | undefined,
  registry: CursorFilterFieldDefinition<TFilter>[],
): ParsedFilterCondition[] {
  if (!filter) {
    return [];
  }

  const registryMap = new Map<string, CursorFilterFieldDefinition<TFilter>>(
    registry.map((fieldDef) => [fieldDef.field, fieldDef]),
  );
  const conditions: ParsedFilterCondition[] = [];

  for (const [field, rawValue] of Object.entries(filter)) {
    if (isEmptyValue(rawValue)) {
      continue;
    }

    const fieldDef = registryMap.get(field);
    if (!fieldDef) {
      continue;
    }

    if (isOperatorObject(rawValue)) {
      for (const [operator, operatorValue] of Object.entries(rawValue)) {
        if (isEmptyValue(operatorValue)) {
          continue;
        }

        if (!fieldDef.operators.includes(operator as FilterOperator)) {
          continue;
        }

        conditions.push({
          field,
          operator: operator as FilterOperator,
          value: operatorValue,
        });
      }

      continue;
    }

    conditions.push({
      field,
      operator: resolveOperator(fieldDef, rawValue),
      value: rawValue,
    });
  }

  return conditions;
}

function buildParamKey(field: string, operator: FilterOperator): string {
  return `filter_${field}_${operator}`;
}

function applyIlikeCondition<TEntity extends ObjectLiteral>(
  qb: SelectQueryBuilder<TEntity>,
  column: string,
  value: unknown,
  paramKey: string,
): void {
  if (Array.isArray(value)) {
    const patterns = value.map((item) => `%${String(item)}%`);
    qb.andWhere(`${column} ILIKE ANY (:${paramKey})`, { [paramKey]: patterns });
    return;
  }

  qb.andWhere(`${column} ILIKE :${paramKey}`, { [paramKey]: `%${String(value)}%` });
}

function applyInCondition<TEntity extends ObjectLiteral>(
  qb: SelectQueryBuilder<TEntity>,
  column: string,
  value: unknown,
  paramKey: string,
): void {
  const values = Array.isArray(value) ? value : [value];
  qb.andWhere(`${column} IN (:...${paramKey})`, { [paramKey]: values });
}

export function applyFilters<TEntity extends ObjectLiteral, TFilter extends object>(
  qb: SelectQueryBuilder<TEntity>,
  conditions: ParsedFilterCondition[],
  registry: CursorFilterFieldDefinition<TFilter>[],
  ctx: FilterApplyContext,
): SelectQueryBuilder<TEntity> {
  const registryMap = new Map<string, CursorFilterFieldDefinition<TFilter>>(
    registry.map((fieldDef) => [fieldDef.field, fieldDef]),
  );

  for (const condition of conditions) {
    const fieldDef = registryMap.get(condition.field);
    if (!fieldDef) {
      continue;
    }

    if (fieldDef.apply) {
      fieldDef.apply(qb, condition, ctx);
      continue;
    }

    const paramKey = buildParamKey(condition.field, condition.operator);

    if (!fieldDef.column) {
      continue;
    }

    switch (condition.operator) {
      case 'eq':
        qb.andWhere(`${fieldDef.column} = :${paramKey}`, { [paramKey]: condition.value });
        break;
      case 'neq':
        qb.andWhere(`${fieldDef.column} != :${paramKey}`, { [paramKey]: condition.value });
        break;
      case 'gte':
        qb.andWhere(`${fieldDef.column} >= :${paramKey}`, { [paramKey]: condition.value });
        break;
      case 'lte':
        qb.andWhere(`${fieldDef.column} <= :${paramKey}`, { [paramKey]: condition.value });
        break;
      case 'gt':
        qb.andWhere(`${fieldDef.column} > :${paramKey}`, { [paramKey]: condition.value });
        break;
      case 'lt':
        qb.andWhere(`${fieldDef.column} < :${paramKey}`, { [paramKey]: condition.value });
        break;
      case 'ilike':
        applyIlikeCondition(qb, fieldDef.column, condition.value, paramKey);
        break;
      case 'in':
        applyInCondition(qb, fieldDef.column, condition.value, paramKey);
        break;
      default:
        break;
    }
  }

  return qb;
}
