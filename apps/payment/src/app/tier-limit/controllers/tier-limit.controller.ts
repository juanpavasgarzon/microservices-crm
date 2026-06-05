import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { ValidateTierLimitDto } from '@libs/common-dto';

import { ValidateTierLimitUseCase } from '../use-cases/validate-tier-limit.use-case';

@Controller()
export class TierLimitController {
  constructor(private readonly validateTierLimitUseCase: ValidateTierLimitUseCase) {}

  @MessagePattern({ cmd: 'payment.validate-tier-limit' })
  validateTierLimit(@Payload() dto: ValidateTierLimitDto): Promise<void> {
    return this.validateTierLimitUseCase.execute(dto);
  }
}
