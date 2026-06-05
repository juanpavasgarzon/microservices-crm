import { ApiProperty } from '@nestjs/swagger';

import { SuppressionListVisibility } from '@libs/common-enum';

import { CursorPaginationMetadataResponse } from '../common/pagination.response';

import { ContactResponse } from './contact.response';

export class SuppressionListResponse {
  @ApiProperty({ description: 'Suppression list primary key in tenant DB' })
  id: string;

  @ApiProperty({ description: 'Purchase transaction correlation ID' })
  transactionId: string;

  @ApiProperty({ description: 'Suppression list name' })
  name: string;

  @ApiProperty({ description: 'Optional description', required: false })
  description?: string;

  @ApiProperty({ description: 'List visibility', enum: SuppressionListVisibility })
  visibility: SuppressionListVisibility;

  @ApiProperty({ description: 'Owner user ID for private lists', required: false })
  ownerId?: string;

  @ApiProperty({ description: 'Number of contacts in the list' })
  contactCount: number;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}

export class ListSuppressionListsResponse {
  @ApiProperty({ description: 'Suppression lists page', type: [SuppressionListResponse] })
  items: SuppressionListResponse[];

  @ApiProperty({ description: 'Pagination metadata', type: CursorPaginationMetadataResponse })
  metadata: CursorPaginationMetadataResponse;
}

export class ListSuppressionListContactsResponse {
  @ApiProperty({ description: 'Contacts in the suppression list', type: [ContactResponse] })
  items: ContactResponse[];

  @ApiProperty({ description: 'Pagination metadata', type: CursorPaginationMetadataResponse })
  metadata: CursorPaginationMetadataResponse;
}
