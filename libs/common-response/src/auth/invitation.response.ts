import { ApiProperty } from '@nestjs/swagger';

import { UserRole } from '@libs/common-enum';

export class InviteUserResponse {
  @ApiProperty({ description: 'Created invitation UUID' })
  invitationId: string;

  @ApiProperty({ description: 'Created user UUID' })
  userId: string;

  @ApiProperty({ description: 'Invited email address' })
  email: string;

  @ApiProperty({ description: 'Assigned role', enum: UserRole })
  role: UserRole;

  @ApiProperty({ description: 'Confirmation message' })
  message: string;
}

export class InvitationResponse {
  @ApiProperty({ description: 'Invitation UUID' })
  id: string;

  @ApiProperty({ description: 'Invited user email' })
  email: string;

  @ApiProperty({ description: 'Assigned role', enum: UserRole })
  role: UserRole;

  @ApiProperty({ description: 'Invitation expiration date' })
  expiresAt: Date;

  @ApiProperty({ description: 'Acceptance date', required: false })
  acceptedAt: Date | null;

  @ApiProperty({ description: 'Creation date' })
  createdAt: Date;
}
