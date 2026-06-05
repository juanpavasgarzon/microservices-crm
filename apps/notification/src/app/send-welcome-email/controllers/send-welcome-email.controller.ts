import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

import { SendWelcomeEmailDto } from '@libs/common-dto';

import { SendWelcomeEmailUseCase } from '../use-cases/send-welcome-email.use-case';

@Controller()
export class SendWelcomeEmailController {
  constructor(private readonly sendWelcomeEmailUseCase: SendWelcomeEmailUseCase) {}

  @EventPattern('notification.send-welcome-email')
  sendWelcomeEmail(@Payload() dto: SendWelcomeEmailDto): Promise<void> {
    return this.sendWelcomeEmailUseCase.execute(dto);
  }
}
