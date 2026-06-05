import { AuthStrategy, type UserRole } from '@libs/common-enum';
import { ApiProperty } from '@nestjs/swagger';

export class AuthenticateResponse {
  @ApiProperty({ description: 'User UUID' })
  userId: string;

  @ApiProperty({ description: 'Customer UUID' })
  customerId: string;

  @ApiProperty({ description: 'Email address' })
  email: string;

  @ApiProperty({ description: 'First name' })
  firstName: string;

  @ApiProperty({ description: 'Last name' })
  lastName: string;

  @ApiProperty({ description: 'User role' })
  role: UserRole;

  @ApiProperty({ description: 'Authentication strategy used' })
  strategy: AuthStrategy;

  @ApiProperty({ description: 'Token expiry (Unix timestamp)', required: false })
  expiresAt?: number;

  @ApiProperty({ description: 'API key UUID when authenticated via API key', required: false })
  apiKeyId?: string;
}
