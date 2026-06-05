export interface CursorPaginationMetadata {
  total: number;
  limit: number;
  hasMore: boolean;
  nextCursor: string | null;
}

export interface CursorPage<T> {
  items: T[];
  metadata: CursorPaginationMetadata;
}

export interface CursorPageOptions {
  cursor?: string;
  limit: number;
}

export function encodeCursor(id: string): string {
  return Buffer.from(id).toString('base64url');
}

export function decodeCursor(cursor: string): string {
  return Buffer.from(cursor, 'base64url').toString('utf8');
}

export function buildPage<T extends { id: string }>(items: T[], limit: number, total: number): CursorPage<T> {
  const hasMore = items.length > limit;
  const pageItems = hasMore ? items.slice(0, limit) : items;
  const nextCursor = hasMore ? encodeCursor(pageItems[pageItems.length - 1].id) : null;

  return {
    items: pageItems,
    metadata: {
      total,
      limit,
      hasMore,
      nextCursor,
    },
  };
}
