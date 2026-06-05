import { ApiProperty } from '@nestjs/swagger';

import { CursorPaginationMetadataResponse } from '../common/pagination.response';

import { EmailType, PhoneType, SocialProvider, VerificationStatus } from '@libs/common-enum';

import { CustomFieldValueResponse } from './custom-field.response';

export class EmailResponse {
  @ApiProperty({ description: 'Email address' })
  address: string;

  @ApiProperty({ description: 'Email type', enum: EmailType })
  type: EmailType;

  @ApiProperty({ description: 'Whether verified', required: false })
  verified?: boolean;
}

export class PhoneResponse {
  @ApiProperty({ description: 'Phone type', enum: PhoneType })
  type: PhoneType;

  @ApiProperty({ description: 'Country dial code' })
  countryCode: string;

  @ApiProperty({ description: 'Phone number' })
  number: string;
}

export class SocialProfileResponse {
  @ApiProperty({ description: 'Social network', enum: SocialProvider })
  provider: SocialProvider;

  @ApiProperty({ description: 'Profile URL' })
  url: string;
}

export class LocationResponse {
  @ApiProperty({ description: 'City or locality', required: false })
  locality?: string;

  @ApiProperty({ description: 'Metro area', required: false })
  metro?: string;

  @ApiProperty({ description: 'State or region', required: false })
  region?: string;

  @ApiProperty({ description: 'Country code', required: false })
  country?: string;

  @ApiProperty({ description: 'Continent', required: false })
  continent?: string;

  @ApiProperty({ description: 'Postal code', required: false })
  postalCode?: string;
}

export class EmploymentResponse {
  @ApiProperty({ description: 'Job title', required: false })
  title?: string;

  @ApiProperty({ description: 'Company ID', required: false })
  companyId?: string;

  @ApiProperty({ description: 'Industry sector', required: false })
  industry?: string;
}

export class ContactInsightsResponse {
  @ApiProperty({ description: 'LinkedIn connections count', required: false })
  linkedinConnections?: number;

  @ApiProperty({ description: 'Inferred annual salary in USD', required: false })
  inferredSalary?: number;

  @ApiProperty({ description: 'Years of professional experience', required: false })
  yearsExperience?: number;

  @ApiProperty({ description: 'Contact quality score 0–100', required: false })
  score?: number;
}

export class VerificationResponse {
  @ApiProperty({ description: 'Verification status', enum: VerificationStatus })
  status: VerificationStatus;

  @ApiProperty({ description: 'Last verification date', required: false })
  lastVerifiedAt?: Date;
}

export class ContactResponse {
  @ApiProperty({ description: 'Contact primary key in tenant DB' })
  id: string;

  @ApiProperty({ description: 'Purchase transaction correlation ID' })
  transactionId: string;

  @ApiProperty({ description: 'Contact ID from auth DB' })
  contactId: string;

  @ApiProperty({ description: 'Whether contact is blacklisted' })
  blacklisted: boolean;

  @ApiProperty({ description: 'First name' })
  firstName: string;

  @ApiProperty({ description: 'Middle name', required: false })
  middleName?: string;

  @ApiProperty({ description: 'Last name' })
  lastName: string;

  @ApiProperty({ description: 'Gender', required: false })
  gender?: string;

  @ApiProperty({ description: 'Birth year', required: false })
  birthYear?: number;

  @ApiProperty({ description: 'Birth date', required: false })
  birthDate?: Date;

  @ApiProperty({ description: 'Email list', type: [EmailResponse] })
  emails: EmailResponse[];

  @ApiProperty({ description: 'Phone list', type: [PhoneResponse] })
  phones: PhoneResponse[];

  @ApiProperty({ description: 'Social profiles', type: [SocialProfileResponse] })
  socialProfiles: SocialProfileResponse[];

  @ApiProperty({ description: 'Location', type: LocationResponse, required: false })
  location?: LocationResponse;

  @ApiProperty({ description: 'Current employment', type: EmploymentResponse, required: false })
  currentEmployment?: EmploymentResponse;

  @ApiProperty({ description: 'Assigned user ID', required: false })
  assignedTo?: string;

  @ApiProperty({ description: 'Short bio or notes', required: false })
  summary?: string;

  @ApiProperty({ description: 'Enrichment insights', type: ContactInsightsResponse, required: false })
  insights?: ContactInsightsResponse;

  @ApiProperty({ description: 'Email verification details', type: VerificationResponse, required: false })
  verification?: VerificationResponse;

  @ApiProperty({ description: 'Custom field values with metadata', type: [CustomFieldValueResponse] })
  customFields: CustomFieldValueResponse[];

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}

export class ListContactsResponse {
  @ApiProperty({ description: 'Contacts page', type: [ContactResponse] })
  items: ContactResponse[];

  @ApiProperty({ description: 'Pagination metadata', type: CursorPaginationMetadataResponse })
  metadata: CursorPaginationMetadataResponse;
}
