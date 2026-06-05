import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class SignUpDto {
  @ApiProperty({ description: 'Work email address' })
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Min 8 chars, one uppercase, one digit, one special character' })
  @IsString()
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/, {
    message: 'Min 8 chars, one uppercase, one digit and one special character',
  })
  @MinLength(8)
  password: string;

  @ApiProperty({ description: 'Country dial code (e.g. +57)' })
  @IsString()
  @MaxLength(20)
  @IsNotEmpty()
  dial_code: string;

  @ApiProperty({ description: 'Phone number without dial code' })
  @IsNumber()
  @IsNotEmpty()
  phone_number: number;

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
}

export class ResendEmailDto {
  @ApiProperty({ description: 'Email of the pending account' })
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string;
}

export class VerificationDto {
  @ApiProperty({ description: '6-digit token from the verification email' })
  @IsString()
  @IsNotEmpty()
  token: string;
}
