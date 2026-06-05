import { ApiProperty } from '@nestjs/swagger';

import { CustomerStatus, IdentifierType } from '@libs/common-enum';

export class IdentifierResponse {
  @ApiProperty({ description: 'Tax identifier type', enum: IdentifierType })
  type: IdentifierType;

  @ApiProperty({ description: 'Tax identifier number' })
  number: string;
}

export class CustomerLocationResponse {
  @ApiProperty({ description: 'Street address line 1', required: false })
  streetAddress?: string;

  @ApiProperty({ description: 'Street address line 2', required: false })
  streetAddress2?: string;

  @ApiProperty({ description: 'City', required: false })
  city?: string;

  @ApiProperty({ description: 'State or region', required: false })
  state?: string;

  @ApiProperty({ description: 'Country', required: false })
  country?: string;

  @ApiProperty({ description: 'Postal or zip code', required: false })
  zipCode?: string;

  @ApiProperty({ description: 'Geographic reference', required: false })
  geo?: string;
}

export class CustomerResponse {
  @ApiProperty({ description: 'Customer UUID' })
  id: string;

  @ApiProperty({ description: 'Email domain used at registration' })
  domain: string;

  @ApiProperty({ description: 'Legal business name for billing', required: false })
  businessName?: string;

  @ApiProperty({ description: 'Tax identifier', type: IdentifierResponse, required: false })
  identifier?: IdentifierResponse;

  @ApiProperty({ description: 'Stripe customer ID', required: false })
  stripeId?: string;

  @ApiProperty({ description: 'Billing address', type: CustomerLocationResponse, required: false })
  location?: CustomerLocationResponse;

  @ApiProperty({ description: 'Customer account status', enum: CustomerStatus })
  status: CustomerStatus;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}
