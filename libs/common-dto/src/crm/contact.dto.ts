import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { CompanyType, EmailType, PhoneType, SocialProvider, SuppressionListVisibility } from '@libs/common-enum';

import { CursorPaginateDto } from '../common/cursor-paginate.dto';
import { AddressDto, CompanySocialProfileDto } from './company.dto';
import { CustomFieldValueInputDto } from './custom-field.dto';

export class EmailDto {
  @ApiProperty({ description: 'Email address' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ description: 'Email type', enum: EmailType })
  @IsString()
  @IsNotEmpty()
  type: EmailType;

  @ApiProperty({ description: 'Whether this email has been verified', required: false })
  @IsBoolean()
  @IsOptional()
  verified?: boolean;
}

export class PhoneDto {
  @ApiProperty({ description: 'Phone type', enum: PhoneType })
  @IsString()
  @IsNotEmpty()
  type: PhoneType;

  @ApiProperty({ description: 'Country dial code, e.g. +1' })
  @IsString()
  @IsNotEmpty()
  countryCode: string;

  @ApiProperty({ description: 'Phone number without country code' })
  @IsString()
  @IsNotEmpty()
  number: string;
}

export class SocialProfileDto {
  @ApiProperty({ description: 'Social network', enum: SocialProvider })
  @IsString()
  @IsNotEmpty()
  provider: SocialProvider;

  @ApiProperty({ description: 'Profile URL' })
  @IsString()
  @IsNotEmpty()
  url: string;
}

export class LocationDto {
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

  @ApiProperty({ description: 'Country code', required: false })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiProperty({ description: 'Continent', required: false })
  @IsString()
  @IsOptional()
  continent?: string;

  @ApiProperty({ description: 'Postal code', required: false })
  @IsString()
  @IsOptional()
  postalCode?: string;
}

export class EmploymentDto {
  @ApiProperty({ description: 'Job title', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ description: 'Company ID', required: false })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsOptional()
  companyId?: string;

  @ApiProperty({ description: 'Industry sector', required: false })
  @IsString()
  @IsOptional()
  industry?: string;
}

export class ContactInsightsDto {
  @ApiProperty({ description: 'LinkedIn connections count', required: false })
  @IsInt()
  @IsOptional()
  linkedinConnections?: number;

  @ApiProperty({ description: 'Inferred annual salary in USD', required: false })
  @IsInt()
  @IsOptional()
  inferredSalary?: number;

  @ApiProperty({ description: 'Years of professional experience', required: false })
  @IsInt()
  @IsOptional()
  yearsExperience?: number;

  @ApiProperty({ description: 'Contact quality score 0–100', required: false })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  score?: number;
}

export class ContactSuppressionListInputDto {
  @ApiProperty({ description: 'Existing suppression list ID', required: false })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsOptional()
  id?: string;

  @ApiProperty({ description: 'List name when creating', required: false })
  @ValidateIf((dto: ContactSuppressionListInputDto) => !dto.id)
  @IsString()
  @IsNotEmpty()
  name?: string;

  @ApiProperty({ description: 'List visibility when creating', enum: SuppressionListVisibility, required: false })
  @ValidateIf((dto: ContactSuppressionListInputDto) => !dto.id)
  @IsEnum(SuppressionListVisibility)
  visibility?: SuppressionListVisibility;

  @ApiProperty({ description: 'List description when creating', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}

export class ContactCompanyInputDto {
  @ApiProperty({ description: 'Existing company ID', required: false })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsOptional()
  id?: string;

  @ApiProperty({ description: 'Company name when creating', required: false })
  @ValidateIf((dto: ContactCompanyInputDto) => !dto.id)
  @IsString()
  @IsNotEmpty()
  name?: string;

  @ApiProperty({ description: 'Company type when creating', enum: CompanyType, required: false })
  @ValidateIf((dto: ContactCompanyInputDto) => !dto.id)
  @IsEnum(CompanyType)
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

  @ApiProperty({ description: 'Company custom field values', type: [CustomFieldValueInputDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CustomFieldValueInputDto)
  @IsOptional()
  customFields?: CustomFieldValueInputDto[];
}

export class CreateContactDto {
  @ApiProperty({ description: 'Contact ID from auth DB' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  contactId: string;

  @ApiProperty({ description: 'First name' })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ description: 'Middle name', required: false })
  @IsString()
  @IsOptional()
  middleName?: string;

  @ApiProperty({ description: 'Last name' })
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({ description: 'Gender', required: false })
  @IsString()
  @IsOptional()
  gender?: string;

  @ApiProperty({ description: 'Birth year', required: false })
  @IsInt()
  @IsOptional()
  birthYear?: number;

  @ApiProperty({ description: 'Email list', type: [EmailDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EmailDto)
  @IsOptional()
  emails?: EmailDto[];

  @ApiProperty({ description: 'Phone list', type: [PhoneDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PhoneDto)
  @IsOptional()
  phones?: PhoneDto[];

  @ApiProperty({ description: 'Social profiles', type: [SocialProfileDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SocialProfileDto)
  @IsOptional()
  socialProfiles?: SocialProfileDto[];

  @ApiProperty({ description: 'Location', type: LocationDto, required: false })
  @ValidateNested()
  @Type(() => LocationDto)
  @IsOptional()
  location?: LocationDto;

  @ApiProperty({ description: 'Current employment', type: EmploymentDto, required: false })
  @ValidateNested()
  @Type(() => EmploymentDto)
  @IsOptional()
  currentEmployment?: EmploymentDto;

  @ApiProperty({ description: 'User ID this contact is assigned to', required: false })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsOptional()
  assignedTo?: string;

  @ApiProperty({ description: 'Short bio or notes', required: false })
  @IsString()
  @IsOptional()
  summary?: string;

  @ApiProperty({ description: 'Enrichment insights', type: ContactInsightsDto, required: false })
  @ValidateNested()
  @Type(() => ContactInsightsDto)
  @IsOptional()
  insights?: ContactInsightsDto;

  @ApiProperty({ description: 'Custom field values', type: [CustomFieldValueInputDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CustomFieldValueInputDto)
  @IsOptional()
  customFields?: CustomFieldValueInputDto[];

  @ApiProperty({ description: 'Suppression list to add contact to', type: ContactSuppressionListInputDto, required: false })
  @ValidateNested()
  @Type(() => ContactSuppressionListInputDto)
  @IsOptional()
  suppressionList?: ContactSuppressionListInputDto;

  @ApiProperty({ description: 'Company to link or create', type: ContactCompanyInputDto, required: false })
  @ValidateNested()
  @Type(() => ContactCompanyInputDto)
  @IsOptional()
  company?: ContactCompanyInputDto;
}

export class UpdateContactBodyDto {
  @ApiProperty({ description: 'First name', required: false })
  @IsString()
  @IsOptional()
  firstName?: string;

  @ApiProperty({ description: 'Middle name', required: false })
  @IsString()
  @IsOptional()
  middleName?: string;

  @ApiProperty({ description: 'Last name', required: false })
  @IsString()
  @IsOptional()
  lastName?: string;

  @ApiProperty({ description: 'Gender', required: false })
  @IsString()
  @IsOptional()
  gender?: string;

  @ApiProperty({ description: 'Birth year', required: false })
  @IsInt()
  @IsOptional()
  birthYear?: number;

  @ApiProperty({ description: 'Whether the contact is blacklisted', required: false })
  @IsBoolean()
  @IsOptional()
  blacklisted?: boolean;

  @ApiProperty({ description: 'Email list', type: [EmailDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EmailDto)
  @IsOptional()
  emails?: EmailDto[];

  @ApiProperty({ description: 'Phone list', type: [PhoneDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PhoneDto)
  @IsOptional()
  phones?: PhoneDto[];

  @ApiProperty({ description: 'Social profiles', type: [SocialProfileDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SocialProfileDto)
  @IsOptional()
  socialProfiles?: SocialProfileDto[];

  @ApiProperty({ description: 'Location', type: LocationDto, required: false })
  @ValidateNested()
  @Type(() => LocationDto)
  @IsOptional()
  location?: LocationDto;

  @ApiProperty({ description: 'Current employment', type: EmploymentDto, required: false })
  @ValidateNested()
  @Type(() => EmploymentDto)
  @IsOptional()
  currentEmployment?: EmploymentDto;

  @ApiProperty({ description: 'User ID this contact is assigned to', required: false })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsOptional()
  assignedTo?: string;

  @ApiProperty({ description: 'Short bio or notes', required: false })
  @IsString()
  @IsOptional()
  summary?: string;

  @ApiProperty({ description: 'Enrichment insights', type: ContactInsightsDto, required: false })
  @ValidateNested()
  @Type(() => ContactInsightsDto)
  @IsOptional()
  insights?: ContactInsightsDto;

  @ApiProperty({ description: 'Custom field values', type: [CustomFieldValueInputDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CustomFieldValueInputDto)
  @IsOptional()
  customFields?: CustomFieldValueInputDto[];

  @ApiProperty({ description: 'Suppression list to add contact to', type: ContactSuppressionListInputDto, required: false })
  @ValidateNested()
  @Type(() => ContactSuppressionListInputDto)
  @IsOptional()
  suppressionList?: ContactSuppressionListInputDto;

  @ApiProperty({ description: 'Company to link or create', type: ContactCompanyInputDto, required: false })
  @ValidateNested()
  @Type(() => ContactCompanyInputDto)
  @IsOptional()
  company?: ContactCompanyInputDto;
}

export class UpdateContactDto extends UpdateContactBodyDto {
  @ApiProperty({ description: 'Contact ID to update' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class ContactFilterDto {
  @ApiProperty({ description: 'Filter by blacklisted status', required: false })
  @IsBoolean()
  @IsOptional()
  blacklisted?: boolean;

  @ApiProperty({ description: 'Filter by assigned user ID', required: false })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsOptional()
  assignedTo?: string;

  @ApiProperty({ description: 'Filter by first name (partial match)', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  firstName?: string[];

  @ApiProperty({ description: 'Filter by last name (partial match)', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  lastName?: string[];

  @ApiProperty({ description: 'Filter by email (partial match)', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  email?: string[];
}

export class ListContactsDto extends CursorPaginateDto {
  @ApiProperty({ description: 'Contact filters', type: ContactFilterDto, required: false })
  @ValidateNested()
  @Type(() => ContactFilterDto)
  @IsOptional()
  filter?: ContactFilterDto;
}

export class FindContactByIdDto {
  @ApiProperty({ description: 'Contact ID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class DeleteContactDto {
  @ApiProperty({ description: 'Contact ID to delete' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}
