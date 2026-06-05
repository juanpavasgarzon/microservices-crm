import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import { AuthPermission } from '@libs/common-enum';
import { ListBotsResponse } from '@libs/common-response';

import { Permissions } from '../../../decorators/permissions.decorator';
import { AuthProxy } from '../auth.proxy';

@ApiBearerAuth()
@ApiTags('Auth')
@Controller('auth/bots')
export class BotsController {
  constructor(private readonly authProxy: AuthProxy) {}

  @Get()
  @Permissions(AuthPermission.API_KEYS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: ListBotsResponse, description: 'Integration bots with API key metadata' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  list(): Promise<ListBotsResponse> {
    return this.authProxy.request<void, ListBotsResponse>('auth.bots.list');
  }
}
