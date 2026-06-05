import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from 'class-validator';

import { UserRole } from '@libs/common-enum';

export class InviteUserDto {
  @ApiProperty({ description: 'Email address of the invited user' })
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Role to assign to the invited user', enum: UserRole })
  @IsEnum(UserRole, { message: 'Must be a valid user role' })
  role: UserRole;

  @ApiProperty({ description: 'First name' })
  @IsString()
  @MaxLength(50)
  @IsNotEmpty()
  first_name: string;

  @ApiProperty({ description: 'Last name' })
  @IsString()
  @MaxLength(50)
  @IsNotEmpty()
  last_name: string;

  @ApiProperty({ description: 'Country dial code (e.g. +57)', required: false })
  @IsString()
  @MaxLength(20)
  @IsOptional()
  dial_code?: string;

  @ApiProperty({ description: 'Phone number without dial code', required: false })
  @IsNumber()
  @IsOptional()
  phone_number?: number;
}

export class AcceptInvitationDto {
  @ApiProperty({ description: '6-digit token from the invitation email' })
  @IsString()
  @IsNotEmpty()
  token: string;

  @ApiProperty({ description: 'Min 8 chars, one uppercase, one digit, one special character' })
  @IsString()
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/, {
    message: 'Min 8 chars, one uppercase, one digit and one special character',
  })
  @MinLength(8)
  password: string;
}

export class DeleteInvitationDto {
  @ApiProperty({ description: 'Invitation UUID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}

export class ResendInvitationDto {
  @ApiProperty({ description: 'Email of the invited pending user' })
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
