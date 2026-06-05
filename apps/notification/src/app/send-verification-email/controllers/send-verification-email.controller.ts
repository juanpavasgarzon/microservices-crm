import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

import { SendVerificationEmailDto } from '@libs/common-dto';

import { SendVerificationEmailUseCase } from '../use-cases/send-verification-email.use-case';

@Controller()
export class SendVerificationEmailController {
  constructor(private readonly sendVerificationEmailUseCase: SendVerificationEmailUseCase) {}

  @EventPattern('notification.send-verification-email')
  sendVerificationEmail(@Payload() dto: SendVerificationEmailDto): Promise<void> {
    return this.sendVerificationEmailUseCase.execute(dto);
  }
}
