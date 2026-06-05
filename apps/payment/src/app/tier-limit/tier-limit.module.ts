import { Module } from '@nestjs/common';

import { TierLimitController } from './controllers/tier-limit.controller';
import { ValidateTierLimitUseCase } from './use-cases/validate-tier-limit.use-case';

@Module({
  controllers: [TierLimitController],
  providers: [ValidateTierLimitUseCase],
})
export class TierLimitModule {}
