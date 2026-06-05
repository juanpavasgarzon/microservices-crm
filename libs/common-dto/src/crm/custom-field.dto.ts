import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  Min,
  ValidateIf,
  Allow,
  ValidateNested,
} from 'class-validator';

import { CustomFieldEntityType, CustomFieldType } from '@libs/common-enum';
import { Type } from 'class-transformer';

import { CursorPaginateDto } from '../common/cursor-paginate.dto';

export class CreateCustomFieldDto {
  @ApiProperty({ description: 'Unique field key (snake_case)' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z][a-z0-9_]*$/, { message: 'Key must start with a letter and use lowercase snake_case' })
  key: string;

  @ApiProperty({ description: 'Display label' })
  @IsString()
  @IsNotEmpty()
  label: string;

  @ApiProperty({ description: 'Optional description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Field data type', enum: CustomFieldType })
  @IsEnum(CustomFieldType)
  @IsNotEmpty()
  type: CustomFieldType;

  @ApiProperty({ description: 'Entity this field applies to', enum: CustomFieldEntityType })
  @IsEnum(CustomFieldEntityType)
  @IsNotEmpty()
  entityType: CustomFieldEntityType;

  @ApiProperty({ description: 'Whether the field is required', required: false, default: false })
  @IsBoolean()
  @IsOptional()
  required?: boolean;

  @ApiProperty({ description: 'Options for select types', type: [String], required: false })
  @ValidateIf((dto) => dto.type === CustomFieldType.SELECT || dto.type === CustomFieldType.MULTI_SELECT)
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one option is required for select types' })
  @IsString({ each: true })
  options?: string[];

  @ApiProperty({ description: 'Display order', required: false, default: 0 })
  @IsInt()
  @IsOptional()
  displayOrder?: number;
}

export class UpdateCustomFieldBodyDto {
  @ApiProperty({ description: 'Display label', required: false })
  @IsString()
  @IsOptional()
  label?: string;

  @ApiProperty({ description: 'Optional description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Whether the field is required', required: false })
  @IsBoolean()
  @IsOptional()
  required?: boolean;

  @ApiProperty({ description: 'Options for select types', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  options?: string[];

  @ApiProperty({ description: 'Display order', required: false })
  @IsInt()
  @IsOptional()
  displayOrder?: number;

  @ApiProperty({ description: 'Whether the field is active', required: false })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}

export class UpdateCustomFieldDto extends UpdateCustomFieldBodyDto {
  @ApiProperty({ description: 'Custom field ID to update' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class CustomFieldFilterDto {
  @ApiProperty({ description: 'Filter by entity type', enum: CustomFieldEntityType, required: false })
  @IsEnum(CustomFieldEntityType)
  @IsOptional()
  entityType?: CustomFieldEntityType;

  @ApiProperty({ description: 'Filter by active status', required: false })
  @IsBoolean()
  @IsOptional()
  active?: boolean;

  @ApiProperty({ description: 'Filter by field key (partial match)', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  key?: string[];

  @ApiProperty({ description: 'Filter by field label (partial match)', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  label?: string[];
}

export class ListCustomFieldsDto extends CursorPaginateDto {
  @ApiProperty({ description: 'Custom field filters', type: CustomFieldFilterDto, required: false })
  @ValidateNested()
  @Type(() => CustomFieldFilterDto)
  @IsOptional()
  filter?: CustomFieldFilterDto;
}

export class FindCustomFieldByIdDto {
  @ApiProperty({ description: 'Custom field ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class DeactivateCustomFieldDto {
  @ApiProperty({ description: 'Custom field ID to deactivate' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class CustomFieldValueInputDto {
  @ApiProperty({ description: 'Custom field ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;

  @ApiProperty({ description: 'Field value, null to remove' })
  @Allow()
  value: unknown;
}

export class ValidateCustomFieldsDto {
  entityType: CustomFieldEntityType;
  values?: Record<string, unknown>;
  existingValues?: Record<string, unknown>;
}
