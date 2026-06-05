import { ApiKeyResponse, CreateApiKeyResponse } from '@libs/common-response';

import { ApiKey } from '../../database/entities/api-key.entity';
import { User } from '../../database/entities/user.entity';

export function mapApiKeyToResponse(apiKey: ApiKey, botUser: User): ApiKeyResponse {
  return {
    id: apiKey.id,
    name: apiKey.name,
    keyPrefix: apiKey.keyPrefix,
    status: apiKey.status,
    botName: botUser.firstName,
    botEmail: botUser.email,
    botUserId: botUser.id,
    expiresAt: apiKey.expiresAt ?? undefined,
    lastUsedAt: apiKey.lastUsedAt ?? undefined,
    createdAt: apiKey.createdAt,
  };
}

export function mapApiKeyToCreateResponse(apiKey: ApiKey, botUser: User, secret: string): CreateApiKeyResponse {
  return {
    ...mapApiKeyToResponse(apiKey, botUser),
    secret,
  };
}
