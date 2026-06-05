import { Module } from '@nestjs/common';

import { InvitationController } from './controllers/invitation.controller';
import { AcceptInvitationUseCase } from './use-cases/accept-invitation.use-case';
import { DeleteInvitationUseCase } from './use-cases/delete-invitation.use-case';
import { InviteUserUseCase } from './use-cases/invite-user.use-case';
import { ResendInvitationUseCase } from './use-cases/resend-invitation.use-case';

@Module({
  controllers: [InvitationController],
  providers: [InviteUserUseCase, AcceptInvitationUseCase, DeleteInvitationUseCase, ResendInvitationUseCase],
})
export class InvitationModule {}
