import { ApiProperty } from '@nestjs/swagger';

import { CursorPaginationMetadataResponse } from '../common/pagination.response';

import { CustomFieldEntityType, CustomFieldType } from '@libs/common-enum';

export class CustomFieldResponse {
  @ApiProperty({ description: 'Custom field primary key' })
  id: string;

  @ApiProperty({ description: 'Unique field key' })
  key: string;

  @ApiProperty({ description: 'Display label' })
  label: string;

  @ApiProperty({ description: 'Optional description', required: false })
  description?: string;

  @ApiProperty({ description: 'Field data type', enum: CustomFieldType })
  type: CustomFieldType;

  @ApiProperty({ description: 'Entity this field applies to', enum: CustomFieldEntityType })
  entityType: CustomFieldEntityType;

  @ApiProperty({ description: 'Whether the field is required' })
  required: boolean;

  @ApiProperty({ description: 'Options for select types', type: [String], required: false })
  options?: string[];

  @ApiProperty({ description: 'Display order' })
  displayOrder: number;

  @ApiProperty({ description: 'Whether the field is active' })
  active: boolean;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}

export class ListCustomFieldsResponse {
  @ApiProperty({ description: 'Custom fields page', type: [CustomFieldResponse] })
  items: CustomFieldResponse[];

  @ApiProperty({ description: 'Pagination metadata', type: CursorPaginationMetadataResponse })
  metadata: CursorPaginationMetadataResponse;
}

export class CustomFieldValueResponse {
  @ApiProperty({ description: 'Custom field ID' })
  id: string;

  @ApiProperty({ description: 'Unique field key' })
  key: string;

  @ApiProperty({ description: 'Display label' })
  label: string;

  @ApiProperty({ description: 'Optional description', required: false })
  description?: string;

  @ApiProperty({ description: 'Stored field value' })
  value: unknown;
}
