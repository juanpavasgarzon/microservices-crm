import type { ObjectLiteral, SelectQueryBuilder } from 'typeorm';

import { buildPage, decodeCursor } from './cursor-pagination';
import type { CursorPage } from './cursor-pagination';
import { applyFilters, extractFilterConditions } from './filter-pipeline';
import type { CursorFilterFieldDefinition } from './filter-pipeline.types';

export const DEFAULT_CURSOR_PAGE_LIMIT = 20;

export interface PaginateCursorQueryOptions<TEntity extends { id: string }, TFilter extends object> {
  createQueryBuilder: () => SelectQueryBuilder<TEntity>;
  prepareQueryBuilder?: (qb: SelectQueryBuilder<TEntity>) => SelectQueryBuilder<TEntity>;
  filter?: TFilter;
  filterFields: CursorFilterFieldDefinition<TFilter>[];
  cursor?: string;
  limit?: number;
  alias: string;
  defaultLimit?: number;
  cursorColumn?: string;
  orderColumn?: string;
}

export async function paginateCursorQuery<TEntity extends { id: string }, TFilter extends object>(
  options: PaginateCursorQueryOptions<TEntity, TFilter>,
): Promise<CursorPage<TEntity>> {
  const limit = options.limit ?? options.defaultLimit ?? DEFAULT_CURSOR_PAGE_LIMIT;
  const cursorColumn = options.cursorColumn ?? `${options.alias}.id`;
  const orderColumn = options.orderColumn ?? `${options.alias}.id`;
  const conditions = extractFilterConditions(options.filter, options.filterFields);
  const filterContext = { alias: options.alias };

  const countQueryBuilder = options.createQueryBuilder();
  if (options.prepareQueryBuilder) {
    options.prepareQueryBuilder(countQueryBuilder);
  }

  applyFilters(countQueryBuilder, conditions, options.filterFields, filterContext);
  const total = await countQueryBuilder.getCount();

  const dataQueryBuilder = options.createQueryBuilder();
  if (options.prepareQueryBuilder) {
    options.prepareQueryBuilder(dataQueryBuilder);
  }

  applyFilters(dataQueryBuilder, conditions, options.filterFields, filterContext);
  dataQueryBuilder.orderBy(orderColumn, 'ASC').take(limit + 1);

  if (options.cursor) {
    dataQueryBuilder.andWhere(`${cursorColumn} > :cursor`, { cursor: decodeCursor(options.cursor) });
  }

  const entities = await dataQueryBuilder.getMany();
  return buildPage(entities, limit, total);
}
