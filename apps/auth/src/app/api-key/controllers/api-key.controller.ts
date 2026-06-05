import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { CreateApiKeyDto, RevokeApiKeyDto } from '@libs/common-dto';
import { CreateApiKeyResponse, ListApiKeysResponse } from '@libs/common-response';

import { CreateApiKeyUseCase } from '../use-cases/create-api-key.use-case';
import { ListApiKeysUseCase } from '../use-cases/list-api-keys.use-case';
import { RevokeApiKeyUseCase } from '../use-cases/revoke-api-key.use-case';

@Controller()
export class ApiKeyController {
  constructor(
    private readonly createApiKeyUseCase: CreateApiKeyUseCase,
    private readonly listApiKeysUseCase: ListApiKeysUseCase,
    private readonly revokeApiKeyUseCase: RevokeApiKeyUseCase,
  ) {}

  @MessagePattern({ cmd: 'auth.api-key.create' })
  create(@Payload() dto: CreateApiKeyDto): Promise<CreateApiKeyResponse> {
    return this.createApiKeyUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.api-key.list' })
  list(): Promise<ListApiKeysResponse> {
    return this.listApiKeysUseCase.execute();
  }

  @MessagePattern({ cmd: 'auth.api-key.revoke' })
  revoke(@Payload() dto: RevokeApiKeyDto): Promise<void> {
    return this.revokeApiKeyUseCase.execute(dto);
  }
}
