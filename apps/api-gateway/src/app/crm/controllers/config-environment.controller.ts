import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import { TenantInfoResponse } from '@libs/common-response';
import { CrmPermission } from '@libs/common-enum';

import { Permissions } from '../../../decorators/permissions.decorator';
import { CrmProxy } from '../crm.proxy';

@ApiBearerAuth()
@ApiTags('CRM')
@Controller('crm/config-environment')
export class ConfigEnvironmentController {
  constructor(private readonly crmProxy: CrmProxy) {}

  @Get('tenant')
  @Permissions(CrmPermission.CONFIG_ENVIRONMENT_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, description: 'Tenant DB name and provisioning status' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  getTenant(): Promise<TenantInfoResponse> {
    return this.crmProxy.request<void, TenantInfoResponse>('crm.get-tenant');
  }
}
