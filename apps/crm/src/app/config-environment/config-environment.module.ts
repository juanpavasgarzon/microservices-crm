import { Module } from '@nestjs/common';

import { ProvisioningLockService } from '../../redis/provisioning-lock.service';
import { ConfigEnvironmentController } from './controllers/config-environment.controller';
import { GetTenantUseCase } from './use-cases/get-tenant.use-case';
import { ProvisionTenantUseCase } from './use-cases/provision-tenant.use-case';

@Module({
  controllers: [ConfigEnvironmentController],
  providers: [ProvisionTenantUseCase, GetTenantUseCase, ProvisioningLockService],
})
export class ConfigEnvironmentModule {}
