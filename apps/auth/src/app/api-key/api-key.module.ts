import { Module } from '@nestjs/common';

import { ApiKeyController } from './controllers/api-key.controller';
import { CreateApiKeyUseCase } from './use-cases/create-api-key.use-case';
import { ListApiKeysUseCase } from './use-cases/list-api-keys.use-case';
import { RevokeApiKeyUseCase } from './use-cases/revoke-api-key.use-case';

@Module({
  controllers: [ApiKeyController],
  providers: [CreateApiKeyUseCase, ListApiKeysUseCase, RevokeApiKeyUseCase],
})
export class ApiKeyModule {}
