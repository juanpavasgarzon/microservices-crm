import { ApiProperty } from '@nestjs/swagger';

export class CursorPaginationMetadataResponse {
  @ApiProperty({ description: 'Total records matching filters' })
  total: number;

  @ApiProperty({ description: 'Page size limit' })
  limit: number;

  @ApiProperty({ description: 'Whether more results exist' })
  hasMore: boolean;

  @ApiProperty({ description: 'Cursor for next page, null when no more results', required: false })
  nextCursor: string | null;
}
