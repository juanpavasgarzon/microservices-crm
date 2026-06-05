import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

import { SendInvitationEmailDto } from '@libs/common-dto';

import { SendInvitationEmailUseCase } from '../use-cases/send-invitation-email.use-case';

@Controller()
export class SendInvitationEmailController {
  constructor(private readonly sendInvitationEmailUseCase: SendInvitationEmailUseCase) {}

  @EventPattern('notification.send-invitation-email')
  sendInvitationEmail(@Payload() dto: SendInvitationEmailDto): Promise<void> {
    return this.sendInvitationEmailUseCase.execute(dto);
  }
}
