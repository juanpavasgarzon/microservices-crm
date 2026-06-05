import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';

import { IdentifierType } from '@libs/common-enum';

export class IdentifierDto {
  @ApiProperty({ description: 'Tax identifier type', enum: IdentifierType })
  @IsEnum(IdentifierType)
  @IsNotEmpty()
  type: IdentifierType;

  @ApiProperty({ description: 'Tax identifier number' })
  @IsString()
  @IsNotEmpty()
  number: string;
}

export class CustomerLocationDto {
  @ApiProperty({ description: 'Street address line 1', required: false })
  @IsString()
  @IsOptional()
  streetAddress?: string;

  @ApiProperty({ description: 'Street address line 2', required: false })
  @IsString()
  @IsOptional()
  streetAddress2?: string;

  @ApiProperty({ description: 'City', required: false })
  @IsString()
  @IsOptional()
  city?: string;

  @ApiProperty({ description: 'State or region', required: false })
  @IsString()
  @IsOptional()
  state?: string;

  @ApiProperty({ description: 'Country', required: false })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiProperty({ description: 'Postal or zip code', required: false })
  @IsString()
  @IsOptional()
  zipCode?: string;

  @ApiProperty({ description: 'Geographic reference', required: false })
  @IsString()
  @IsOptional()
  geo?: string;
}

export class UpdateCustomerBodyDto {
  @ApiProperty({ description: 'Legal business name for billing', required: false })
  @IsString()
  @IsOptional()
  businessName?: string;

  @ApiProperty({ description: 'Tax identifier', type: IdentifierDto, required: false })
  @ValidateNested()
  @Type(() => IdentifierDto)
  @IsOptional()
  identifier?: IdentifierDto;

  @ApiProperty({ description: 'Billing address', type: CustomerLocationDto, required: false })
  @ValidateNested()
  @Type(() => CustomerLocationDto)
  @IsOptional()
  location?: CustomerLocationDto;
}
