import { ApiProperty } from '@nestjs/swagger';

import { UserRole, UserStatus } from '@libs/common-enum';

export class UserResponse {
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

  @ApiProperty({ description: 'Team role', enum: UserRole })
  role: UserRole;

  @ApiProperty({ description: 'Account status', enum: UserStatus })
  status: UserStatus;

  @ApiProperty({ description: 'Created timestamp' })
  createdAt: Date;
}

export class ListUsersResponse {
  @ApiProperty({ description: 'Human team members', type: [UserResponse] })
  items: UserResponse[];
}
