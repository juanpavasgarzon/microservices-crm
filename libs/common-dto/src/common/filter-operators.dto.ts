import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';

export class NumericOperatorsDto {
  @ApiProperty({ description: 'Greater than or equal', required: false })
  @IsNumber()
  @IsOptional()
  gte?: number;

  @ApiProperty({ description: 'Less than or equal', required: false })
  @IsNumber()
  @IsOptional()
  lte?: number;

  @ApiProperty({ description: 'Greater than', required: false })
  @IsNumber()
  @IsOptional()
  gt?: number;

  @ApiProperty({ description: 'Less than', required: false })
  @IsNumber()
  @IsOptional()
  lt?: number;
}

export class StringOperatorsDto {
  @ApiProperty({ description: 'Exact match', required: false })
  @IsString()
  @IsOptional()
  eq?: string;

  @ApiProperty({ description: 'Case-insensitive contains', required: false })
  @IsString()
  @IsOptional()
  ilike?: string;

  @ApiProperty({ description: 'Not equal', required: false })
  @IsString()
  @IsOptional()
  neq?: string;
}

export class InOperatorsDto {
  @ApiProperty({ description: 'Match any value in list', type: [String], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  in?: string[];
}
