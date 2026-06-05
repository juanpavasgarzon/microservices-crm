import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { ProvisionTenantDto } from '@libs/common-dto';
import { ProvisionTenantResponse, TenantInfoResponse } from '@libs/common-response';

import { GetTenantUseCase } from '../use-cases/get-tenant.use-case';
import { ProvisionTenantUseCase } from '../use-cases/provision-tenant.use-case';

@Controller()
export class ConfigEnvironmentController {
  constructor(
    private readonly provisionTenantUseCase: ProvisionTenantUseCase,
    private readonly getTenantUseCase: GetTenantUseCase,
  ) {}

  @MessagePattern({ cmd: 'crm.provision-tenant' })
  provisionTenant(@Payload() dto: ProvisionTenantDto): Promise<ProvisionTenantResponse> {
    return this.provisionTenantUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.get-tenant' })
  getTenant(): Promise<TenantInfoResponse> {
    return this.getTenantUseCase.execute();
  }
}
