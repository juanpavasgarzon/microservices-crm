import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateApiKeyDto {
  @ApiProperty({ description: 'API key label for admin UI' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({ description: 'Bot display name; defaults to key name' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  botName?: string;

  @ApiPropertyOptional({ description: 'Bot email; defaults to internal service address' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  botEmail?: string;
}

export class RevokeApiKeyDto {
  @ApiProperty({ description: 'API key UUID' })
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  id: string;
}
