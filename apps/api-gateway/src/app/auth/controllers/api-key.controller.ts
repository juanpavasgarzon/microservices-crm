import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import { CreateApiKeyDto, RevokeApiKeyDto } from '@libs/common-dto';
import { AuthPermission } from '@libs/common-enum';
import { CreateApiKeyResponse, ListApiKeysResponse } from '@libs/common-response';

import { TokenCacheService } from '../../../context/token-cache.service';
import { Permissions } from '../../../decorators/permissions.decorator';
import { AuthProxy } from '../auth.proxy';

@ApiBearerAuth()
@ApiTags('Auth')
@Controller('auth/api-keys')
export class ApiKeyController {
  constructor(
    private readonly authProxy: AuthProxy,
    private readonly tokenCacheService: TokenCacheService,
  ) {}

  @Post()
  @Permissions(AuthPermission.API_KEYS_MANAGE)
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateApiKeyDto, description: 'API key and optional bot metadata' })
  @ApiResponse({ status: HttpStatus.CREATED, type: CreateApiKeyResponse, description: 'Created API key with secret' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Admin role required' })
  create(@Body() dto: CreateApiKeyDto): Promise<CreateApiKeyResponse> {
    return this.authProxy.request<CreateApiKeyDto, CreateApiKeyResponse>('auth.api-key.create', dto);
  }

  @Get()
  @Permissions(AuthPermission.API_KEYS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: ListApiKeysResponse, description: 'Customer API keys' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  list(): Promise<ListApiKeysResponse> {
    return this.authProxy.request<void, ListApiKeysResponse>('auth.api-key.list');
  }

  @Delete(':id')
  @Permissions(AuthPermission.API_KEYS_MANAGE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'API key UUID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'API key revoked' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'API key not found' })
  async revoke(@Param('id') id: string): Promise<void> {
    const dto: RevokeApiKeyDto = { id };
    await this.authProxy.request<RevokeApiKeyDto, void>('auth.api-key.revoke', dto);
    await this.tokenCacheService.markApiKeyRevoked(id);
  }
}
