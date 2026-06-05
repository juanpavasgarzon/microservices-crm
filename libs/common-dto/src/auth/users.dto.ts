import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

import { UserRole } from '@libs/common-enum';

export class FindUserByIdDto {
  @ApiProperty({ description: 'User UUID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class UpdateUserBodyDto {
  @ApiPropertyOptional({ description: 'First name' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  firstName?: string;

  @ApiPropertyOptional({ description: 'Last name' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  lastName?: string;

  @ApiPropertyOptional({ description: 'Country dial code' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  dialCode?: string;

  @ApiPropertyOptional({ description: 'Phone number' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  phoneNumber?: string;

  @ApiPropertyOptional({ description: 'Team role', enum: UserRole })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}

export class UpdateUserDto extends UpdateUserBodyDto {
  @ApiProperty({ description: 'User UUID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}
