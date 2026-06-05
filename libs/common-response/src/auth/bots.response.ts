import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import { ApiKeyStatus, UserStatus } from '@libs/common-enum';

export class BotResponse {
  @ApiProperty({ description: 'Bot user UUID' })
  id: string;

  @ApiProperty({ description: 'Bot display name' })
  name: string;

  @ApiProperty({ description: 'Bot email address' })
  email: string;

  @ApiProperty({ description: 'Bot account status', enum: UserStatus })
  status: UserStatus;

  @ApiProperty({ description: 'Linked API key UUID' })
  apiKeyId: string;

  @ApiProperty({ description: 'API key label' })
  apiKeyName: string;

  @ApiProperty({ description: 'Visible API key prefix' })
  keyPrefix: string;

  @ApiProperty({ description: 'API key status', enum: ApiKeyStatus })
  apiKeyStatus: ApiKeyStatus;

  @ApiPropertyOptional({ description: 'Last API key usage', required: false })
  lastUsedAt?: Date;

  @ApiProperty({ description: 'Bot created timestamp' })
  createdAt: Date;
}

export class ListBotsResponse {
  @ApiProperty({ description: 'Integration bots', type: [BotResponse] })
  items: BotResponse[];
}
