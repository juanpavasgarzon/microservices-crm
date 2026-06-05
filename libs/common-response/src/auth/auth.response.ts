import { ApiProperty } from '@nestjs/swagger';

import { UserStatus } from '@libs/common-enum';

import { CustomerResponse } from './customer.response';

export class LoginResponse {
  @ApiProperty({ description: 'JWT access token' })
  token: string;

  @ApiProperty({ description: 'JWT refresh token' })
  refreshToken: string;

  @ApiProperty({ description: 'Access token expiry in seconds' })
  expiresIn: number;

  @ApiProperty({ description: 'Refresh token expiry in seconds' })
  refreshTokenExpiresIn: number;
}

export class GetUserResponse {
  @ApiProperty({ description: 'User UUID' })
  id: string;

  @ApiProperty({ description: 'Email address' })
  email: string;

  @ApiProperty({ description: 'First name' })
  firstName: string;

  @ApiProperty({ description: 'Last name' })
  lastName: string;

  @ApiProperty({ description: 'Country dial code' })
  dialCode: string;

  @ApiProperty({ description: 'Phone number' })
  phoneNumber: string;

  @ApiProperty({ description: 'Account status', enum: UserStatus })
  status: UserStatus;

  @ApiProperty({ description: 'Customer details', type: CustomerResponse })
  customer: CustomerResponse;

  @ApiProperty({ description: 'Role-based permissions', type: [String] })
  permissions: string[];
}
