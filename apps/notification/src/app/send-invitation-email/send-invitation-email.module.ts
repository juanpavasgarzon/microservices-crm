import { Module } from '@nestjs/common';

import { SendInvitationEmailController } from './controllers/send-invitation-email.controller';
import { SendInvitationEmailUseCase } from './use-cases/send-invitation-email.use-case';

@Module({
  controllers: [SendInvitationEmailController],
  providers: [SendInvitationEmailUseCase],
})
export class SendInvitationEmailModule {}
