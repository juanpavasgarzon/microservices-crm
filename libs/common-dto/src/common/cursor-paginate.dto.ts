import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CursorPaginateDto {
  @ApiProperty({ description: 'Pagination cursor from previous page', required: false })
  @IsString()
  @IsOptional()
  cursor?: string;

  @ApiProperty({ description: 'Page size, 1–100', required: false, default: 20 })
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number;
}
