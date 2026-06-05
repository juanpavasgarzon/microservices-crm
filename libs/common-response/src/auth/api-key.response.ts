import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ApiKeyStatus } from '@libs/common-enum';

export class ApiKeyResponse {
  @ApiProperty({ description: 'API key UUID' })
  id: string;

  @ApiProperty({ description: 'API key label' })
  name: string;

  @ApiProperty({ description: 'Visible key prefix for identification' })
  keyPrefix: string;

  @ApiProperty({ description: 'API key status', enum: ApiKeyStatus })
  status: ApiKeyStatus;

  @ApiProperty({ description: 'Bot display name' })
  botName: string;

  @ApiProperty({ description: 'Bot email address' })
  botEmail: string;

  @ApiProperty({ description: 'Bot user UUID' })
  botUserId: string;

  @ApiPropertyOptional({ description: 'Expiry timestamp', required: false })
  expiresAt?: Date;

  @ApiPropertyOptional({ description: 'Last used timestamp', required: false })
  lastUsedAt?: Date;

  @ApiProperty({ description: 'Created timestamp' })
  createdAt: Date;
}

export class CreateApiKeyResponse extends ApiKeyResponse {
  @ApiProperty({ description: 'Full API key secret — shown only once' })
  secret: string;
}

export class ListApiKeysResponse {
  @ApiProperty({ description: 'API keys for the customer', type: [ApiKeyResponse] })
  items: ApiKeyResponse[];
}
