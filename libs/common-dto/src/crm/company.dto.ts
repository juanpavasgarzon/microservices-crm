import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsLatitude,
  IsLongitude,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { CompanyType, SocialProvider } from '@libs/common-enum';

import { CursorPaginateDto } from '../common/cursor-paginate.dto';

import { CustomFieldValueInputDto } from './custom-field.dto';

export class CompanySocialProfileDto {
  @ApiProperty({ description: 'Social network', enum: SocialProvider })
  @IsEnum(SocialProvider)
  @IsNotEmpty()
  provider: SocialProvider;

  @ApiProperty({ description: 'Profile URL' })
  @IsString()
  @IsNotEmpty()
  url: string;
}

export class GeoCoordinatesDto {
  @ApiProperty({ description: 'Latitude coordinate' })
  @IsLatitude()
  latitude: number;

  @ApiProperty({ description: 'Longitude coordinate' })
  @IsLongitude()
  longitude: number;
}

export class AddressDto {
  @ApiProperty({ description: 'Street address line 1', required: false })
  @IsString()
  @IsOptional()
  streetAddress?: string;

  @ApiProperty({ description: 'Street address line 2', required: false })
  @IsString()
  @IsOptional()
  addressLine2?: string;

  @ApiProperty({ description: 'City or locality', required: false })
  @IsString()
  @IsOptional()
  locality?: string;

  @ApiProperty({ description: 'Metro area', required: false })
  @IsString()
  @IsOptional()
  metro?: string;

  @ApiProperty({ description: 'State or region', required: false })
  @IsString()
  @IsOptional()
  region?: string;

  @ApiProperty({ description: 'Postal code', required: false })
  @IsString()
  @IsOptional()
  postalCode?: string;

  @ApiProperty({ description: 'Country code', required: false })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiProperty({ description: 'Continent', required: false })
  @IsString()
  @IsOptional()
  continent?: string;

  @ApiProperty({ description: 'Geographic coordinates', type: GeoCoordinatesDto, required: false })
  @ValidateNested()
  @Type(() => GeoCoordinatesDto)
  @IsOptional()
  geo?: GeoCoordinatesDto;
}

export class CreateCompanyDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Company type', enum: CompanyType })
  @IsEnum(CompanyType)
  @IsNotEmpty()
  type: CompanyType;

  @ApiProperty({ description: 'Industry sector', required: false })
  @IsString()
  @IsOptional()
  industry?: string;

  @ApiProperty({ description: 'Company size label', required: false })
  @IsString()
  @IsOptional()
  size?: string;

  @ApiProperty({ description: 'External system identifiers', required: false })
  @IsObject()
  @IsOptional()
  externalIds?: Record<string, string>;

  @ApiProperty({ description: 'Social profiles', type: [CompanySocialProfileDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CompanySocialProfileDto)
  @IsOptional()
  socialProfiles?: CompanySocialProfileDto[];

  @ApiProperty({ description: 'Headquarters address', type: AddressDto, required: false })
  @ValidateNested()
  @Type(() => AddressDto)
  @IsOptional()
  headquarters?: AddressDto;

  @ApiProperty({ description: 'Custom field values', type: [CustomFieldValueInputDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CustomFieldValueInputDto)
  @IsOptional()
  customFields?: CustomFieldValueInputDto[];
}

export class UpdateCompanyBodyDto {
  @ApiProperty({ description: 'Company name', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'Company type', enum: CompanyType, required: false })
  @IsEnum(CompanyType)
  @IsOptional()
  type?: CompanyType;

  @ApiProperty({ description: 'Industry sector', required: false })
  @IsString()
  @IsOptional()
  industry?: string;

  @ApiProperty({ description: 'Company size label', required: false })
  @IsString()
  @IsOptional()
  size?: string;

  @ApiProperty({ description: 'External system identifiers', required: false })
  @IsObject()
  @IsOptional()
  externalIds?: Record<string, string>;

  @ApiProperty({ description: 'Social profiles', type: [CompanySocialProfileDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CompanySocialProfileDto)
  @IsOptional()
  socialProfiles?: CompanySocialProfileDto[];

  @ApiProperty({ description: 'Headquarters address', type: AddressDto, required: false })
  @ValidateNested()
  @Type(() => AddressDto)
  @IsOptional()
  headquarters?: AddressDto;

  @ApiProperty({ description: 'Custom field values', type: [CustomFieldValueInputDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CustomFieldValueInputDto)
  @IsOptional()
  customFields?: CustomFieldValueInputDto[];
}

export class UpdateCompanyDto extends UpdateCompanyBodyDto {
  @ApiProperty({ description: 'Company ID to update' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class CompanyFilterDto {
  @ApiProperty({ description: 'Filter by company type', enum: CompanyType, required: false })
  @IsEnum(CompanyType)
  @IsOptional()
  type?: CompanyType;

  @ApiProperty({ description: 'Filter by industry sector', required: false })
  @IsString()
  @IsOptional()
  industry?: string;

  @ApiProperty({ description: 'Filter by company name (partial match)', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  name?: string[];
}

export class ListCompaniesDto extends CursorPaginateDto {
  @ApiProperty({ description: 'Company filters', type: CompanyFilterDto, required: false })
  @ValidateNested()
  @Type(() => CompanyFilterDto)
  @IsOptional()
  filter?: CompanyFilterDto;
}

export class FindCompanyByIdDto {
  @ApiProperty({ description: 'Company ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class DeleteCompanyDto {
  @ApiProperty({ description: 'Company ID to delete' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}
