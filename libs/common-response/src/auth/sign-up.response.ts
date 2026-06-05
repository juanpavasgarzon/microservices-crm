import { ApiProperty } from '@nestjs/swagger';

export class SignUpResponse {
  @ApiProperty({ description: 'Created user UUID' })
  userId: string;

  @ApiProperty({ description: 'Created customer UUID' })
  customerId: string;

  @ApiProperty({ description: 'Registered email address' })
  email: string;

  @ApiProperty({ description: 'Confirmation message' })
  message: string;
}
