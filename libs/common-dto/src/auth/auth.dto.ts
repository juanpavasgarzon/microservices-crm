import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class GetUserDto {
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  userId: string;
}

export class LoginDto {
  @ApiProperty({ description: 'Registered email address' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Account password' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
