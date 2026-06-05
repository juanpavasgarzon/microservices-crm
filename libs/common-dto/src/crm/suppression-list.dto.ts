import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested
} from 'class-validator';

import { Type } from 'class-transformer';

import { SuppressionListVisibility } from '@libs/common-enum';

import { CursorPaginateDto } from '../common/cursor-paginate.dto';

export class CreateSuppressionListDto {
  @ApiProperty({ description: 'Suppression list name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Optional description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'List visibility', enum: SuppressionListVisibility })
  @IsEnum(SuppressionListVisibility)
  @IsNotEmpty()
  visibility: SuppressionListVisibility;
}

export class UpdateSuppressionListBodyDto {
  @ApiProperty({ description: 'Suppression list name', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'Optional description', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateSuppressionListDto extends UpdateSuppressionListBodyDto {
  @ApiProperty({ description: 'Suppression list ID to update' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class SuppressionListFilterDto {
  @ApiProperty({ description: 'Filter by visibility', enum: SuppressionListVisibility, required: false })
  @IsEnum(SuppressionListVisibility)
  @IsOptional()
  visibility?: SuppressionListVisibility;

  @ApiProperty({ description: 'Filter by list name (partial match)', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  name?: string[];
}

export class ListSuppressionListsDto extends CursorPaginateDto {
  @ApiProperty({ description: 'Suppression list filters', type: SuppressionListFilterDto, required: false })
  @ValidateNested()
  @Type(() => SuppressionListFilterDto)
  @IsOptional()
  filter?: SuppressionListFilterDto;
}

export class FindSuppressionListByIdDto {
  @ApiProperty({ description: 'Suppression list ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class DeleteSuppressionListDto {
  @ApiProperty({ description: 'Suppression list ID to delete' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class AddContactsToSuppressionListDto {
  @ApiProperty({ description: 'Suppression list ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  listId: string;

  @ApiProperty({ description: 'Contact IDs to add', type: [String] })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one contact ID is required' })
  @IsUUID('all', { each: true, message: 'Each contact ID must be a valid UUID' })
  contactIds: string[];
}

export class AddSuppressionListContactsBodyDto {
  @ApiProperty({ description: 'Contact IDs to add', type: [String] })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one contact ID is required' })
  @IsUUID('all', { each: true, message: 'Each contact ID must be a valid UUID' })
  contactIds: string[];
}

export class RemoveContactsFromSuppressionListDto {
  @ApiProperty({ description: 'Suppression list ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  listId: string;

  @ApiProperty({ description: 'Contact IDs to remove', type: [String] })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one contact ID is required' })
  @IsUUID('all', { each: true, message: 'Each contact ID must be a valid UUID' })
  contactIds: string[];
}

export class RemoveSuppressionListContactsBodyDto {
  @ApiProperty({ description: 'Contact IDs to remove', type: [String] })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one contact ID is required' })
  @IsUUID('all', { each: true, message: 'Each contact ID must be a valid UUID' })
  contactIds: string[];
}

export class ListSuppressionListContactsQueryDto extends CursorPaginateDto {}

export class ListSuppressionListContactsDto extends ListSuppressionListContactsQueryDto {
  @ApiProperty({ description: 'Suppression list ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  listId: string;
}
