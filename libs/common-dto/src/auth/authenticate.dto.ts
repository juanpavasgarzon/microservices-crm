import { ApiProperty } from '@nestjs/swagger';
import { AuthScheme } from '@libs/common-enum';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class AuthenticateDto {
  @ApiProperty()
  @IsEnum(AuthScheme)
  scheme: AuthScheme;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  credentials: string;
}
