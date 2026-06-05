import { ApiProperty } from '@nestjs/swagger';

export class DefaultResponse {
  @ApiProperty({ description: 'Whether the operation succeeded' })
  success: boolean;

  @ApiProperty({ description: 'Result message' })
  message: string;
}
