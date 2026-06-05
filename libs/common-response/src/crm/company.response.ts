import { ApiProperty } from '@nestjs/swagger';

import { CursorPaginationMetadataResponse } from '../common/pagination.response';

import { CompanyType, SocialProvider, VerificationStatus } from '@libs/common-enum';

import { CustomFieldValueResponse } from './custom-field.response';

export class CompanySocialProfileResponse {
  @ApiProperty({ description: 'Social network', enum: SocialProvider })
  provider: SocialProvider;

  @ApiProperty({ description: 'Profile URL' })
  url: string;
}

export class GeoCoordinatesResponse {
  @ApiProperty({ description: 'Latitude coordinate' })
  latitude: number;

  @ApiProperty({ description: 'Longitude coordinate' })
  longitude: number;
}

export class AddressResponse {
  @ApiProperty({ description: 'Street address line 1', required: false })
  streetAddress?: string;

  @ApiProperty({ description: 'Street address line 2', required: false })
  addressLine2?: string;

  @ApiProperty({ description: 'City or locality', required: false })
  locality?: string;

  @ApiProperty({ description: 'Metro area', required: false })
  metro?: string;

  @ApiProperty({ description: 'State or region', required: false })
  region?: string;

  @ApiProperty({ description: 'Postal code', required: false })
  postalCode?: string;

  @ApiProperty({ description: 'Country code', required: false })
  country?: string;

  @ApiProperty({ description: 'Continent', required: false })
  continent?: string;

  @ApiProperty({ description: 'Geographic coordinates', type: GeoCoordinatesResponse, required: false })
  geo?: GeoCoordinatesResponse;
}

export class VerificationMetadataResponse {
  @ApiProperty({ description: 'Verification status', enum: VerificationStatus })
  status: VerificationStatus;

  @ApiProperty({ description: 'Last verification date', required: false })
  lastVerifiedAt?: Date;

  @ApiProperty({ description: 'Verification score 0–100', required: false })
  score?: number;
}

export class CompanyResponse {
  @ApiProperty({ description: 'Company primary key in tenant DB' })
  id: string;

  @ApiProperty({ description: 'Purchase transaction correlation ID' })
  transactionId: string;

  @ApiProperty({ description: 'Company name' })
  name: string;

  @ApiProperty({ description: 'Company type', enum: CompanyType })
  type: CompanyType;

  @ApiProperty({ description: 'Industry sector', required: false })
  industry?: string;

  @ApiProperty({ description: 'Company size label', required: false })
  size?: string;

  @ApiProperty({ description: 'External system identifiers', required: false })
  externalIds?: Record<string, string>;

  @ApiProperty({ description: 'Social profiles', type: [CompanySocialProfileResponse] })
  socialProfiles: CompanySocialProfileResponse[];

  @ApiProperty({ description: 'Headquarters address', type: AddressResponse, required: false })
  headquarters?: AddressResponse;

  @ApiProperty({ description: 'Verification details', type: VerificationMetadataResponse, required: false })
  verification?: VerificationMetadataResponse;

  @ApiProperty({ description: 'Custom field values with metadata', type: [CustomFieldValueResponse] })
  customFields: CustomFieldValueResponse[];

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}

export class ListCompaniesResponse {
  @ApiProperty({ description: 'Companies page', type: [CompanyResponse] })
  items: CompanyResponse[];

  @ApiProperty({ description: 'Pagination metadata', type: CursorPaginationMetadataResponse })
  metadata: CursorPaginationMetadataResponse;
}
