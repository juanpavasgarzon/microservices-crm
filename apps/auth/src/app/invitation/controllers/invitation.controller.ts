import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { AcceptInvitationDto, DeleteInvitationDto, InviteUserDto, ResendInvitationDto } from '@libs/common-dto';
import { DefaultResponse, InviteUserResponse } from '@libs/common-response';

import { AcceptInvitationUseCase } from '../use-cases/accept-invitation.use-case';
import { DeleteInvitationUseCase } from '../use-cases/delete-invitation.use-case';
import { InviteUserUseCase } from '../use-cases/invite-user.use-case';
import { ResendInvitationUseCase } from '../use-cases/resend-invitation.use-case';

@Controller()
export class InvitationController {
  constructor(
    private readonly inviteUserUseCase: InviteUserUseCase,
    private readonly acceptInvitationUseCase: AcceptInvitationUseCase,
    private readonly deleteInvitationUseCase: DeleteInvitationUseCase,
    private readonly resendInvitationUseCase: ResendInvitationUseCase,
  ) {}

  @MessagePattern({ cmd: 'auth.invite-user' })
  inviteUser(@Payload() dto: InviteUserDto): Promise<InviteUserResponse> {
    return this.inviteUserUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.accept-invitation' })
  acceptInvitation(@Payload() dto: AcceptInvitationDto): Promise<DefaultResponse> {
    return this.acceptInvitationUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.delete-invitation' })
  deleteInvitation(@Payload() dto: DeleteInvitationDto): Promise<DefaultResponse> {
    return this.deleteInvitationUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.resend-invitation' })
  resendInvitation(@Payload() dto: ResendInvitationDto): Promise<DefaultResponse> {
    return this.resendInvitationUseCase.execute(dto);
  }
}
