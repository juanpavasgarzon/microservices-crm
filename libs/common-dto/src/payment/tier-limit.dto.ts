import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, Min } from 'class-validator';

import { TierLimitKey } from '@libs/common-enum';

export class ValidateTierLimitDto {
  @ApiProperty({ description: 'Tier limit key to validate', enum: TierLimitKey })
  @IsEnum(TierLimitKey, { message: 'Must be a valid tier limit key' })
  limitKey: TierLimitKey;

  @ApiProperty({ description: 'Current usage count before creating the new resource' })
  @IsInt()
  @Min(0)
  currentUsage: number;
}
